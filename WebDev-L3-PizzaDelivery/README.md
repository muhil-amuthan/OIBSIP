# OvenLab — Level 3 Pizza Delivery

Original React + Express + MongoDB full-stack internship project. Custom pizza builder, email verification, JWT user/admin access, reset email, real Razorpay **test-only** checkout, order tracking, transaction-backed stock and scheduled low-stock alerts.

## Setup

1. Use Node.js 22+ and a MongoDB **replica set** (transactions require replica sets, including MongoDB Atlas). Create a dedicated database.
2. Copy `.env.example` to `.env`. Set your own random JWT secret, Mongo URI, SMTP credentials and sender, admin alert address, and **Razorpay test-mode** key/secret. Never commit secrets. Live key IDs are refused.
3. Run `npm ci`, `npm run build`. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` and run `npm run seed-admin` once to create separate staff account.
4. Run `npm start`; open http://localhost:4100. For frontend development, use `npm run dev` with backend running.
5. Use fictional customer details only; complete verification via the configured SMTP mailbox. Test checkout uses Razorpay's test instruments. No real transactions or deliveries.

## Design

- Customer registration, verification resend, password reset (expiring hashed random tokens, one-time use). JWT with role, expiry and revocation on password reset; passwords bcrypt-hashed. Admin separately provisioned; no user input can grant admin role.
- Five bases, five sauces, three cheeses, six vegetables, house favourites, order summary calculated client-side and checked server-side.
- Database transaction reserves ingredient stock during test checkout; successful captured payment is verified via provider API and HMAC signature; quantity decrements exactly once. Pending test order is resumable. Order progression is restricted to the three required states. User dashboard polls every four seconds when visible.
- Inventory has configurable quantity and low-stock threshold; cron polls every five minutes and sends email at most once per day per low-stock item after delivery. Manual quantity cannot undercut reservations.

## Scope and verification

- `npm test` runs domain checks and (when `TEST_MONGODB_URI` points to a test replica set) real Mongo integration with **mock** SMTP and payment providers. CI starts an isolated Mongo replica set; no real emails or payments are created.
- `npm run build` verifies the React bundle.
- Real external Razorpay test checkout and real email delivery require authorized keys and are not claimed verified until exercised. Do not use as a production order system. Abandoned test orders reserve stock until resumed; production would need provider-side payment reconciliation, a durable webhook and reservation-expiry workflow, monitoring and deployment-specific security review.
- Only test mode is supported, no paid plans enabled. No live credentials in this repository.

## Demo walkthrough

Register test customer, verify email, sign in, choose all ingredients, review total, pay with test checkout, watch initial order state. In a separate admin login, inspect stock, update a threshold, advance status, then return to customer view. Show the order changes and stock decrement. Demonstrate forgot password and invalid login separately. Capture transparent title card with full name, assigned track and task title.
