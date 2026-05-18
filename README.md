<<<<<<< HEAD
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
=======
# payshield-app

Next.js frontend for PayShield — connect your Stellar wallet, create jobs, and track escrow status in real time.

---

## Overview

`payshield-app` is the user-facing interface of the PayShield protocol. It allows gig workers and clients to interact with the PayShield escrow system directly from their browser — no technical knowledge required.

Users connect their Stellar wallet, post or accept jobs, and monitor payment status through a clean, intuitive dashboard backed by live on-chain data.

---

## Key Features

- **Wallet Connection** — Connect any Stellar-compatible wallet (Freighter, Albedo)
- **Job Dashboard** — Browse open jobs, post new work, and manage active contracts
- **Escrow Tracker** — Real-time escrow status pulled directly from Soroban contracts
- **Payment Flow** — Initiate, approve, and receive USDC payments in a few clicks
- **Transaction History** — Full record of all escrow activity tied to your wallet

---

## User Flow

```
Client lands on app → Connects Stellar wallet
        ↓
Client posts a job with USDC deposit amount
        ↓
Worker browses open jobs → Accepts a job
        ↓
Worker completes work and notifies client
        ↓
Client reviews and approves → USDC released to worker
```

---

## Project Structure

```
payshield-app/
├── app/
│   ├── page.tsx                  # Landing page
│   ├── dashboard/
│   │   └── page.tsx              # Main user dashboard
│   ├── jobs/
│   │   ├── page.tsx              # Job listings
│   │   └── [id]/
│   │       └── page.tsx          # Individual job detail
│   └── escrow/
│       └── [id]/
│           └── page.tsx          # Escrow status tracker
├── components/
│   ├── WalletConnect.tsx         # Stellar wallet connection component
│   ├── JobCard.tsx               # Job listing card component
│   ├── EscrowStatus.tsx          # Real-time escrow state display
│   ├── PaymentFlow.tsx           # Step-by-step payment UI
│   └── TransactionHistory.tsx    # Wallet transaction history
├── lib/
│   ├── stellar.ts                # Stellar SDK helper functions
│   └── api.ts                    # PayShield API client
├── .env.example
├── package.json
└── README.md
```

---

## Pages & Components

| Item | Description | Status |
|---|---|---|
| Landing page | Hero, product explainer, CTA | 🔲 Open for contribution |
| Wallet connection | Freighter/Albedo wallet integration | 🔲 Open for contribution |
| Job listings page | Browse and filter open jobs | 🔲 Open for contribution |
| Post a job form | Client job creation with USDC amount | 🔲 Open for contribution |
| Job detail page | Full job info, accept button for workers | 🔲 Open for contribution |
| Escrow status tracker | Live on-chain escrow state display | 🔲 Open for contribution |
| Payment approval UI | Client approves and triggers USDC release | 🔲 Open for contribution |
| Transaction history | Full escrow history per wallet | 🔲 Open for contribution |

---

## Tech Stack

- **Next.js 14** — React framework with App Router
- **TypeScript** — Primary language
- **Tailwind CSS** — Styling
- **Freighter API** — Stellar wallet connection
- **Stellar SDK** (`@stellar/stellar-sdk`) — Blockchain interaction
- **React Query** — Server state management
- **Shadcn/ui** — Component library

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- [Freighter Wallet](https://www.freighter.app/) browser extension installed
- A funded Stellar testnet account — use [Stellar Friendbot](https://friendbot.stellar.org)

### Installation

```bash
# Clone the repository
git clone https://github.com/payshield-labs/payshield-app.git
cd payshield-app

# Install dependencies
npm install

# Copy environment variable template
cp .env.example .env
```

### Configuration

Open your `.env` file and fill in your values:

```env
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_ESCROW_CONTRACT_ID=your_deployed_contract_id_here
```

> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

### Running the App

```bash
# Development mode
npm run dev

# Production build
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Current Status

| Feature | Status |
|---|---|
| Project scaffolding | ✅ Done |
| Landing page | 🔲 Open for contribution |
| Wallet connection (Freighter) | 🔲 Open for contribution |
| Job listings page | 🔲 Open for contribution |
| Post a job form | 🔲 Open for contribution |
| Escrow status tracker | 🔲 Open for contribution |
| Payment approval UI | 🔲 Open for contribution |
| Transaction history | 🔲 Open for contribution |
| Mobile responsiveness | 🔲 Open for contribution |

---

## Contributing

We welcome contributors at all experience levels — especially frontend developers familiar with Next.js, TypeScript, and Web3 wallet integrations.

Browse the [Issues](https://github.com/payshield-labs/payshield-app/issues) tab to find tasks that match your skill level.

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Build your changes with clean, well-commented code
4. Ensure the app runs without errors locally
5. Open a Pull Request with screenshots or a short demo where relevant

All PRs are reviewed within 48 hours.

---

## Related Repositories

| Repo | Description |
|---|---|
| [payshield-contracts](https://github.com/payshield-labs/payshield-contracts) | Soroban smart contracts — core escrow logic in Rust |
| [payshield-api](https://github.com/payshield-labs/payshield-api) | NestJS backend — job orchestration and Stellar integration |

---

## License

MIT — see [LICENSE](./LICENSE) for details.

---

> Built with ❤️ by [PayShield Labs](https://github.com/payshield-labs) — making gig work trustless, global, and fair.
>>>>>>> 4081bfaa3d9c0db22e17e24ee66cd0a0f80c4ee8
