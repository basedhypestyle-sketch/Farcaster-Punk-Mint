# Farcaster Punks — Public Mint Mini App (Base)

This package is **public-mint only** (no server, no private keys).
Anyone can mint via the web UI which calls SeaDrop's `mintPublic`.

Steps to deploy:
1. Push this repo to GitHub.
2. Connect repository to Vercel, set Root Directory to `frontend/`.
3. Add environment variables in Vercel Project Settings (Build & Runtime):
   - VITE_SEADROP_ADDRESS = 0x00005EA00Ac477B1030CE78506496E8C2dE24bf5
   - VITE_NFT_CONTRACT_ADDRESS = 0x27F914F2E4488D6750808E8FB2ea27D374547B69
   - VITE_CHAIN_ID = 8453
4. Deploy. Open the site, connect MetaMask to Base, and click Mint Public.

Security: No private keys are stored anywhere in this repo. Frontend interacts directly with SeaDrop contract.
