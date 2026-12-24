/**
 * Pure helpers for customer account resolution and per-customer isolation
 * of orders and saved delivery addresses.
 */

export function normalizeCustomerEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function resolveCustomerAccount({
  accounts = [],
  name = '',
  email = '',
  phone = '',
  mode = 'signin',
}) {
  const cleanedEmail = String(email || '').trim();
  const normalizedEmail = normalizeCustomerEmail(cleanedEmail);
  const cleanedName = String(name || '').trim();
  const cleanedPhone = String(phone || '').trim();

  const existing = accounts.find(
    (acc) => normalizeCustomerEmail(acc.email) === normalizedEmail
  );

  if (existing) {
    const resolvedAccount = {
      ...existing,
      email: cleanedEmail || existing.email,
      name:
        mode === 'signup' && cleanedName
          ? cleanedName
          : existing.name || cleanedName || normalizedEmail.split('@')[0] || 'Atelier Guest',
      phone: cleanedPhone || existing.phone || '',
    };

    const nextAccounts = accounts.map((acc) =>
      normalizeCustomerEmail(acc.email) === normalizedEmail ? resolvedAccount : acc
    );

    return { account: resolvedAccount, accounts: nextAccounts };
  }

  const fallbackName =
    cleanedName || (normalizedEmail ? normalizedEmail.split('@')[0] : 'Atelier Guest');

  const newAccount = {
    id: `cust-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: fallbackName,
    email: cleanedEmail,
    phone: cleanedPhone,
    memberSince: 'December 2026',
    tier: 'Atelier Member',
  };

  return {
    account: newAccount,
    accounts: [newAccount, ...accounts],
  };
}

export function filterOrdersForCustomer(orders = [], customerProfile) {
  const activeEmail = normalizeCustomerEmail(customerProfile?.email);
  const activeId = customerProfile?.id;

  if (!activeEmail && !activeId) {
    return [];
  }

  return orders.filter((order) => {
    const orderAccountEmail = normalizeCustomerEmail(
      order?.accountEmail || order?.customer?.email
    );
    if (order?.customerId && activeId) {
      return (
        order.customerId === activeId ||
        (activeEmail !== '' && orderAccountEmail === activeEmail)
      );
    }
    return activeEmail !== '' && orderAccountEmail === activeEmail;
  });
}

export function filterAddressesForCustomer(addresses = [], customerProfile) {
  const activeEmail = normalizeCustomerEmail(customerProfile?.email);
  if (!activeEmail) return [];

  return addresses.filter(
    (addr) =>
      normalizeCustomerEmail(addr.customerEmail || 'ananya.sharma@example.com') ===
      activeEmail
  );
}
