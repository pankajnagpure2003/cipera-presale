# CIPERA Presale UI

Responsive React + Vite + Tailwind CSS implementation of the CIPERA presale landing page.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Included
- CIPERA logo asset
- Centered hero section with blue/white visual direction
- Presale purchase card with USDT/USDC selector and illustrative allocation estimate
- Five presale phase cards
- 120-day vesting and 5% direct referral sections
- Participation steps, token details, FAQ and footer
- Responsive mobile navigation

## Important integration notes
This package is a frontend UI starter. Wallet connection and on-chain purchases are intentionally not simulated or enabled. Before production, configure:
- Official BNB Smart Chain chain ID and RPC
- Verified CIP token and presale contract addresses
- Official USDT and USDC BEP-20 token addresses
- Wallet connector (e.g. wagmi + WalletConnect / injected provider)
- Contract ABI and purchase/allowance methods
- Confirmed vesting release mechanics and referral commission settlement rules

The purchase estimate currently uses the supplied Phase 1 price ($0.10) as a visual preview. Connect live contract data before using it for actual purchases. Phase status and sold progress are not represented as live data.
