# Banking Portal

A web-based banking portal built with Angular 21 and PrimeNG. The app lets bank staff view customer info, check account balances, and go through transaction history — all from one place.

---

## Tech Stack

- Angular 21
- PrimeNG (UI components)
- TypeScript
- SCSS

---

## Getting Started

Make sure you have Node.js and Angular CLI installed before anything else.

```bash
npm install -g @angular/cli
```

Then clone the repo and install dependencies:

```bash
npm install
```

To run the app locally:

```bash
npm start
```

Open your browser and go to `http://localhost:4200`

To build for production:

```bash
npm run build
```

Output will be in the `dist/` folder.

---

## Features

- **Login** — simple authentication screen, redirects to dashboard on success. Unauthenticated users can't access any other page.

- **Dashboard** — landing page after login, gives a quick overview.

- **Customer List** — browse all customers with their basic info (name, CIF, national ID, segment, email, phone).

- **Customer Details** — click on any customer to see their full profile.

- **Account Views** — each customer can have multiple accounts. You can see the account type, currency, IBAN, current balance, and status.

- **Transaction History** — view all transactions per account, including date, amount, merchant, category, and whether it's a debit or credit.

- **Monthly Insights** — a summary per month showing total debits, total credits, and the top spending category.

- **Currency Formatting** — amounts are displayed in a clean, readable format across the app.

---

## Assumptions

- The app is intended for internal bank staff, not end customers.
- Authentication is handled on the frontend for now — no real backend auth integration yet.
- Customer and account data is expected to come from a REST API (base service is already set up).
- Each customer can have more than one account.
- Transactions are always linked to a specific account, not directly to a customer.
- The app assumes the API returns data in the formats defined in the models (Customer, Account, Transaction).
- No role-based access control at this stage — any logged-in user can see everything.
