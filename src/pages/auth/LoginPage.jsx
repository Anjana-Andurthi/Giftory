import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Gift,
  KeyRound,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { Badge, Button, Card, Input } from '../../components/common';
import { useShop } from '../../hooks/useShop';
import './LoginPage.css';

/**
 * Unified Customer & Admin Sign-In Portal (/login).
 * - Customer login / account creation redirects directly to the Home Page (/).
 * - Admin login unlocks the Admin Atelier Console and redirects to /admin.
 */
export default function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    customerAccounts,
    customerProfile,
    isCustomerAuthenticated,
    isAdminAuthenticated,
    loginCustomer,
    setAdminAuthenticated,
  } = useShop();

  const initialRole = searchParams.get('role') === 'admin' ? 'admin' : 'customer';
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'signin';

  const [role, setRole] = useState(initialRole);
  const [customerMode, setCustomerMode] = useState(initialMode);

  const [customerForm, setCustomerForm] = useState({
    name: customerProfile?.name || 'Ananya Sharma',
    email: customerProfile?.email || 'ananya.sharma@example.com',
    phone: customerProfile?.phone || '+91 98201 44510',
    password: 'giftory-demo',
  });
  const [customerError, setCustomerError] = useState('');

  const [adminPasscode, setAdminPasscode] = useState('GIFTORY-ADMIN');
  const [adminError, setAdminError] = useState('');

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    setCustomerError('');
    setAdminError('');
    const nextParams = new URLSearchParams(searchParams);
    if (nextRole === 'admin') {
      nextParams.set('role', 'admin');
    } else {
      nextParams.delete('role');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleCustomerSubmit = (event) => {
    event.preventDefault();
    const trimmedEmail = customerForm.email.trim();
    const trimmedPassword = customerForm.password.trim();
    const trimmedName = customerForm.name.trim();

    if (customerMode === 'signup' && !trimmedName) {
      setCustomerError('Please enter your full name to create your GIFTORY account.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setCustomerError('Please enter a valid email address.');
      return;
    }

    if (trimmedPassword.length < 4) {
      setCustomerError('Please enter a password of at least 4 characters.');
      return;
    }

    setCustomerError('');
    const isSameActiveProfile =
      trimmedEmail.toLowerCase() === (customerProfile?.email || '').toLowerCase();

    loginCustomer({
      name:
        customerMode === 'signup'
          ? trimmedName
          : isSameActiveProfile
          ? customerProfile?.name
          : '',
      email: trimmedEmail,
      phone:
        customerMode === 'signup'
          ? customerForm.phone.trim()
          : isSameActiveProfile
          ? customerForm.phone.trim()
          : '',
      mode: customerMode,
    });

    navigate('/', { replace: true });
  };

  const handleAdminSubmit = (event) => {
    event.preventDefault();
    if (adminPasscode.trim().toUpperCase() !== 'GIFTORY-ADMIN') {
      setAdminError('Admin passcode must be GIFTORY-ADMIN (pre-filled for demo convenience).');
      return;
    }
    setAdminError('');
    setAdminAuthenticated(true);
    navigate('/admin', { replace: true });
  };

  return (
    <section className="login-section login-reference-page">
      <div className="login-shell login-reference-shell">
        <div className="login-editorial-panel">
          <div className="login-editorial-brand">
            <span className="login-brand-mark"><Gift size={20} /></span>
            <span className="login-brand-name">GIFTORY</span>
            <small>EDITORIAL GIFTING</small>
          </div>
          <div className="login-editorial-message">
            <span className="login-editorial-eyebrow">THE ART OF THOUGHTFUL GIVING</span>
            <h1>A World of Thoughtful<br />Gifting Awaits</h1>
            <p>Curated gifts for every occasion, crafted with love,<br />packed with elegance.</p>
          </div>
          <div className="login-editorial-footnote"><span /> A little joy, beautifully wrapped <span /></div>
        </div>

        <div className="login-card-wrap">
          <Card variant="ivory" elevated>
            <div className="login-reference-card">
              <span className="login-card-kicker">WELCOME TO GIFTORY</span>
              <h2>Welcome to GIFTORY</h2>
              <p className="login-card-subtitle">Sign in to explore, shop or manage the platform.</p>

              <div className="login-role-choice-grid">
                <button type="button" className={`login-role-choice ${role === 'customer' ? 'selected' : ''}`} onClick={() => handleRoleSwitch('customer')}>
                  <span className="login-role-art customer-art"><img src="/images/giftory-customer-role.jpg" alt="Premium customer gift hamper" /></span>
                  <strong>Continue as Customer</strong>
                  <small>Discover & shop for beautifully curated gifts.</small>
                  <span className="login-role-radio">{role === 'customer' ? '✓' : ''}</span>
                </button>
                <button type="button" className={`login-role-choice ${role === 'admin' ? 'selected' : ''}`} onClick={() => handleRoleSwitch('admin')}>
                  <span className="login-role-art admin-art"><img src="/images/giftory-admin-role.jpg" alt="Elegant premium gift collection" /></span>
                  <strong>Continue as Admin</strong>
                  <small>Access the business control centre.</small>
                  <span className="login-role-radio">{role === 'admin' ? '✓' : ''}</span>
                </button>
              </div>

              {role === 'customer' ? (
                <div className="login-auth-panel">
                  {isCustomerAuthenticated && <div className="login-session-box"><Badge variant="success">Signed In as Customer</Badge><strong>{customerProfile?.name}</strong><span>{customerProfile?.email}</span></div>}
                  <div className="login-mode-toggle login-reference-toggle">
                    <button type="button" className={customerMode === 'signin' ? 'active' : ''} onClick={() => { setCustomerMode('signin'); setCustomerError(''); }}>Customer Sign In</button>
                    <button type="button" className={customerMode === 'signup' ? 'active' : ''} onClick={() => { setCustomerMode('signup'); setCustomerForm((prev) => ({ ...prev, name: '', email: '', phone: '' })); setCustomerError(''); }}>Create Account</button>
                  </div>
                  <form className="ds-stack login-reference-form" onSubmit={handleCustomerSubmit} noValidate>
                    {customerMode === 'signup' && <>
                      <Input label="Full Name" required leftIcon={<User size={15} />} placeholder="Enter your full name" value={customerForm.name} onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })} />
                      <Input label="Phone Number" leftIcon={<Phone size={15} />} placeholder="+91 98765 43210" value={customerForm.phone} onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })} />
                    </>}
                    <Input label="Email Address" type="email" required leftIcon={<Mail size={15} />} placeholder="you@example.com" value={customerForm.email} onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })} />
                    <Input label="Password" type="password" required leftIcon={<KeyRound size={15} />} placeholder="Enter password" value={customerForm.password} onChange={(e) => setCustomerForm({ ...customerForm, password: e.target.value })} />
                    {customerError && <p className="input-error-text" role="alert">{customerError}</p>}
                    <Button type="submit" variant="primary" size="lg" fullWidth rightIcon={<ArrowRight size={16} />}>{customerMode === 'signin' ? 'Customer Sign In' : 'Create Customer Account'}</Button>
                  </form>
                  {customerMode === 'signin' && customerAccounts?.length > 0 && <div className="login-account-pills">{customerAccounts.map((acc) => <button key={acc.id || acc.email} type="button" className="login-account-pill" onClick={() => setCustomerForm((prev) => ({ ...prev, name: acc.name, email: acc.email, phone: acc.phone || '' }))}>{acc.name}</button>)}</div>}
                </div>
              ) : (
                <div className="login-auth-panel">
                  {isAdminAuthenticated && <div className="login-session-box"><Badge variant="gold">Admin Session Active</Badge><strong>GIFTORY Admin Console</strong><Link to="/admin">Open Admin Dashboard</Link></div>}
                  <div className="login-mode-heading"><ShieldCheck size={18} /><strong>Administrator Access</strong></div>
                  <form className="ds-stack login-reference-form" onSubmit={handleAdminSubmit}>
                    <Input label="Admin Passcode" leftIcon={<KeyRound size={15} />} value={adminPasscode} error={adminError} helperText="Demo passcode: GIFTORY-ADMIN" onChange={(e) => { setAdminPasscode(e.target.value); if (adminError) setAdminError(''); }} />
                    <Button type="submit" variant="primary" size="lg" fullWidth rightIcon={<ArrowRight size={16} />}>Admin Sign In</Button>
                  </form>
                </div>
              )}
              <div className="login-reference-bottom">Secure role selection <span>✦</span> Thoughtfully made for every occasion</div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
