# GIFTORY — Premium Editorial Gifting

React/Vite frontend for the GIFTORY gifting storefront, customer account area, and separate admin workspace.

## Run locally

1. Install Node.js 20.19+.
2. From this folder run `npm install`.
3. Start the development server with `npm run dev`.
4. Create a production build with `npm run build`.
5. Run the test suite with `npm test`.

## Reference-led redesign

The updated interface follows the supplied GIFTORY reference: an editorial role-selection sign-in page, a customer account dashboard with a gifting banner/quick actions/recently viewed products, and a dedicated burgundy admin workspace with live application KPIs, recorded-order analytics, recent orders, and shortcuts.

### Main updated files

- `src/pages/auth/LoginPage.jsx`
- `src/pages/auth/LoginPage.css`
- `src/pages/customer/CustomerDashboardPage.jsx`
- `src/pages/customer/CustomerDashboardPage.css`
- `src/pages/admin/AdminDashboardPage.jsx`
- `src/components/admin/AdminLayout.jsx`
- `src/components/admin/AdminLayout.css`
- `src/components/admin/AdminRouteGuard.jsx`
- `src/components/admin/AdminManagementPanels.jsx`
- `src/components/admin/AdminPanels.css`
- `src/components/admin/AdminAnalyticsCharts.jsx`
- `src/components/layout/Navbar.jsx`
- `src/components/layout/Footer.jsx`
- `src/reducers/shopReducer.js`

## Demo authentication limitation

This uploaded project is a frontend-only application. Customer and admin role state is stored in browser local storage and the demo admin passcode is `GIFTORY-ADMIN`. The UI keeps the customer and admin experiences separate, but this is not production-grade security. For a real deployment, validate credentials and roles on a backend and enforce admin access on server APIs using secure sessions or signed tokens.

## Analytics data

Dashboard totals and chart series are derived from the application's current product/order state. Monthly charts use recorded `createdAt` values and order totals; product sales use item quantities in recorded orders. If no recorded orders exist, the corresponding charts will be empty rather than showing fabricated historical values.
