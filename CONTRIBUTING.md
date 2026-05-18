# Contributing to PayShield App

Thank you for contributing to `payshield-app`.

This repository is the Next.js frontend for PayShield, built with:

- `next` 16 (App Router)
- `react` 19, `typescript` 5
- `tailwindcss` 4
- `axios` for API calls
- `@stellar/stellar-sdk` and `@stellar/freighter-api`
- `react-query` for client state management

The current codebase includes a starter landing page and component stubs under `components/`, with routes available for:

- `app/page.tsx`
- `app/dashboard/`
- `app/jobs/`
- `app/escrow/`

The main implementation gaps are in wallet integration, job/escrow flow, and API wiring.

---

## Getting Started

1. Fork the repository
2. Clone your fork locally

```bash
git clone <your-fork-url>
cd payshield-app
npm install
```

3. Create a local environment file

```bash
copy nul .env.local
```

Add any required environment values for local development, such as:

```env
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_ESCROW_CONTRACT_ID=
```

> Do not commit your `.env.local` file.

4. Start the development server

```bash
npm run dev
```

5. Run linting before submitting changes

```bash
npm run lint
```

---

## Recommended Workflow

1. Create a feature branch from `main`

```bash
git checkout -b feature/your-feature-name
```

2. Make focused changes in the codebase
3. Keep commits small and descriptive
4. Push your branch

```bash
git push origin feature/your-feature-name
```

5. Open a pull request

---

## Code Style

- Follow the existing TypeScript and React patterns
- Keep `app/` routes and client components clearly separated
- Prefer readable component names and props
- Use the existing Tailwind utility classes for styling
- Keep helper functions in `lib/`
- Remove or replace `TODO` comments when you implement behavior

---

## What to Contribute

The app is currently scaffolded and needs work in these areas:

- Wallet connection flow (`components/WalletConnect.tsx`, `lib/stellar.ts`)
- Job listing and detail pages (`app/jobs/`, `components/JobCard.tsx`)
- Escrow status fetching and display (`components/EscrowStatus.tsx`, `lib/api.ts`)
- Transaction history and wallet-specific views (`components/TransactionHistory.tsx`)
- API client integration for the PayShield backend
- Page layout and branding for the landing/dashboard experience

---

## Pull Request Checklist

- [ ] Branch created from `main`
- [ ] Code compiles successfully
- [ ] Lint passes with `npm run lint`
- [ ] No sensitive data included
- [ ] PR description explains the change clearly
- [ ] Related issue or feature request referenced, if applicable

---

## Issue Reporting

When you file an issue, include:

- What you expected to happen
- What actually happened
- Steps to reproduce the behavior
- Any relevant logs or screenshots

---

## Questions and Discussion

If you are unsure about a change, open an issue or comment on an existing issue before you start working. We welcome improvements, bug fixes, and design updates.

Thank you for contributing to PayShield App!