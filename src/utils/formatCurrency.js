/**
 * Formats numeric amounts cleanly in Indian Rupees (INR) for GIFTORY.
 * Centralized utility so currency formatting stays consistent across cards,
 * live price calculator, cart, and admin analytics.
 */
export function formatCurrency(amount) {
  const numericAmount = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(numericAmount);
}
