# DApp with React - Token Staking Platform

![Ethereum Smart Contract](https://img.shields.io/badge/Ethereum%20Smart%20Contract-Yes-success.svg)
![WalletConnect](https://img.shields.io/badge/WalletConnect-Integrated-orange.svg)
![Reown AppKit](https://img.shields.io/badge/Reown%20AppKit-v1.6.0-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-3.2.5-purple.svg)
![Ethers.js](https://img.shields.io/badge/Ethers.js-v6.13.4-green.svg)

A DeFi staking platform built with React, Vite, Hardhat, and **Reown AppKit (WalletConnect)** for multi-wallet support.

## 🎯 Overview

This project is a decentralized staking platform with a custom ERC20 token (DummyToken). Users can claim tokens, stake them in a vault, and earn rewards over time. Now features **Reown AppKit integration** for seamless multi-wallet connectivity.

### Features

✅ **ERC20 Token** - Custom DummyToken with claim functionality
✅ **Staking Vault** - Stake tokens and earn time-based rewards
✅ **Reward System** - Automatic reward calculation
✅ **Pausable** - Admin can pause/unpause staking
✅ **Reentrancy Protection** - Secure against attacks
✅ **Multi-wallet Support** - 600+ wallets via WalletConnect

## ✨ WalletConnect Integration

This project has been upgraded with **Reown AppKit**:

✅ **600+ Wallet Support** - MetaMask, WalletConnect, Coinbase, Rainbow, Trust, and more
✅ **Modern Ethers.js v6** - Upgraded from v5 for better performance
✅ **Mobile Wallet Support** - QR code scanning
✅ **Beautiful Connect Modal** - Professional UI
✅ **Network Switching** - Easy network changes
✅ **Better Security** - No direct window.ethereum access

### Tech Stack

- **Frontend**: React 18 + Vite + TypeScript
- **Blockchain**: Hardhat + Solidity
- **Web3**: Ethers.js v6 + Reown AppKit v1.6.0
- **Smart Contracts**: OpenZeppelin (ERC20, Pausable, ReentrancyGuard)

## 🚀 Getting Started

### Prerequisites

1. **Node.js** v16+ or later
2. **npm** or **yarn**
3. **Wallet** - MetaMask, Coinbase Wallet, or any WalletConnect-compatible wallet

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd dapp-with-react-main
```

2. Install dependencies:

```bash
npm install
```

This installs:
- `@reown/appkit` - WalletConnect integration
- `@reown/appkit-adapter-ethers` - Ethers.js adapter
- `ethers` v6 - Latest Ethereum library
- `react`, `vite`, and other dependencies

3. Configure environment variables:

Create/update `.env.local`:

```env
VITE_WALLETCONNECT_PROJECT_ID=6b87a3c69cbd8b52055d7aef763148d6
VITE_DUMMY_TOKEN_ADDRESS=YOUR_DEPLOYED_TOKEN_ADDRESS
VITE_STAKING_ADDRESS=YOUR_DEPLOYED_STAKING_ADDRESS
```

### Smart Contract Deployment

1. Compile contracts:

```bash
npx hardhat compile
```

2. Deploy to local network:

```bash
npx hardhat node
# In another terminal:
npx hardhat run scripts/deploy.js --network localhost
```

3. Deploy to testnet (e.g., Sepolia):

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

4. Update `.env.local` with deployed contract addresses

### Running the Application

#### Using the Updated AppKit Integration

1. Update `src/main.jsx` to import the updated App:

```javascript
import App from './App-updated'
```

Or rename the files:
```bash
mv src/App.jsx src/App-old.jsx
mv src/App-updated.jsx src/App.jsx
# Do the same for components
```

2. Start the development server:

```bash
npm run dev
```

3. Open `http://localhost:5173` in your browser

### Project Structure

```
dapp-with-react-main/
├── src/
│   ├── appkit-config.js           # NEW: AppKit configuration
│   ├── web3-updated.js            # NEW: Ethers v6 helpers
│   ├── App-updated.jsx            # NEW: AppKit integrated App
│   ├── components/
│   │   ├── dummyToken-updated.jsx # NEW: Token component
│   │   └── staking-updated.jsx    # NEW: Staking component
│   ├── App.jsx                    # Original app
│   ├── web3.js                    # Original web3 config
│   └── main.jsx                   # Entry point
├── contracts/
│   ├── DummyToken.sol             # ERC20 token contract
│   └── StakingVault.sol           # Staking contract
├── abi/                           # Contract ABIs
├── scripts/                       # Deployment scripts
├── .env.local                     # Environment variables
├── .env.local.example             # Environment template
├── vite.config.js                 # Vite configuration
├── hardhat.config.js              # Hardhat configuration
└── package.json                   # Dependencies
```

## 📖 Usage

### 1. Connect Your Wallet

- Click the **AppKit Connect Button**
- Select your preferred wallet:
  - **MetaMask** - Browser extension
  - **WalletConnect** - Mobile wallets via QR
  - **Coinbase Wallet**, **Rainbow**, **Trust**, or 600+ others
- Approve the connection
- Your address and balance will be displayed

### 2. Claim DummyTokens (DT)

1. Click **"Claim 1000 DT"** button
2. Confirm the transaction in your wallet
3. Wait for confirmation
4. Your DT balance will update
5. Each address can claim once

### 3. Add Token to Wallet

- Click **"Add DT to Wallet"** button
- Approve in your wallet
- DT token will appear in your wallet's asset list

### 4. Stake Tokens

1. In the **Staking Vault** section
2. Enter the amount of DT to stake
3. Click **"Stake DT"**
4. Approve token spending (first time only)
5. Confirm staking transaction
6. Your staked amount will update

### 5. Earn Rewards

- Rewards accrue over time while tokens are staked
- View **"Your Pending Rewards"** in real-time
- Rewards are calculated based on staking duration

### 6. Withdraw Tokens

1. Enter amount to withdraw
2. Click **"Withdraw DT"**
3. Confirm transaction
4. Tokens will be returned to your wallet

### 7. Claim Rewards

- Click **"Claim Rewards"**
- Confirm transaction
- Rewards will be sent to your wallet

## 🔧 AppKit Configuration

The WalletConnect AppKit is configured in `src/appkit-config.js`:

```javascript
import { createAppKit } from '@reown/appkit/react';
import { EthersAdapter } from '@reown/appkit-adapter-ethers';
import { mainnet, sepolia, bscTestnet } from '@reown/appkit/networks';

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;

export const appKit = createAppKit({
  adapters: [new EthersAdapter()],
  networks: [mainnet, sepolia, bscTestnet],
  metadata: {
    name: 'DApp with React - Staking',
    description: 'Staking DApp with ERC20 Token',
    url: 'https://staking-dapp.com',
    icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  projectId,
  features: {
    analytics: true
  }
});
```

### Supported Networks

- Ethereum Mainnet
- Sepolia Testnet
- BSC Testnet

## 🔐 Smart Contracts

### DummyToken.sol

**ERC20 token with claim functionality:**

- `claim()` - Claim 1000 DT tokens (once per address)
- `mint(address to, uint256 amount)` - Owner can mint new tokens
- Standard ERC20 functions (transfer, approve, etc.)

### StakingVault.sol

**Staking contract with rewards:**

- `stake(uint256 amount)` - Stake DT tokens
- `withdraw(uint256 amount)` - Withdraw staked tokens
- `claimReward()` - Claim earned rewards
- `stakedOf(address account)` - View staked amount
- `rewardOf(address account)` - View pending rewards
- `totalStaked()` - View total staked in vault
- `pause()` / `unpause()` - Owner can pause staking (emergency)

**Security Features:**
- ReentrancyGuard protection
- Pausable functionality
- Safe math operations

## 🧪 Testing

Test smart contracts:

```bash
npx hardhat test
```

Test with different wallets:
1. MetaMask
2. Mobile wallets via WalletConnect
3. Coinbase Wallet
4. Hardware wallets

Run coverage:

```bash
npx hardhat coverage
```

## 📊 Ethers v5 vs v6 Migration

The project has been migrated from Ethers v5 to v6. Key changes:

| Ethers v5 | Ethers v6 |
|-----------|-----------|
| `ethers.providers.Web3Provider` | `BrowserProvider` |
| `ethers.utils.parseEther()` | `parseEther()` |
| `ethers.utils.formatEther()` | `formatEther()` |
| `contract.address` | `contract.target` |
| `provider.getSigner()` | `await provider.getSigner()` |

## 🌐 Deployment

### Deploy Contracts

1. Update `hardhat.config.js` with network details
2. Get testnet tokens from faucets
3. Deploy:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### Deploy Frontend

1. Build for production:

```bash
npm run build
```

2. Deploy to hosting (Vercel, Netlify, etc.)
3. Set environment variables on hosting platform
4. Test deployed application

## 📚 Resources

- [Reown AppKit Documentation](https://docs.reown.com/appkit/overview)
- [Ethers.js v6 Documentation](https://docs.ethers.org/v6/)
- [Hardhat Documentation](https://hardhat.org/)
- [Vite Documentation](https://vitejs.dev/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)

## 🐛 Troubleshooting

### Wallet not connecting

1. Ensure wallet is installed and unlocked
2. Check network matches contract network
3. Clear browser cache
4. Try a different wallet

### Transaction failing

1. Ensure you have testnet ETH for gas
2. Check contract addresses are correct
3. Verify contracts are deployed on current network
4. Check browser console for errors

### Build errors

1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Clear Vite cache: `rm -rf node_modules/.vite`
4. Restart development server

## 🔒 Security

- Audited OpenZeppelin contracts used
- ReentrancyGuard prevents reentrancy attacks
- Pausable for emergency stops
- Safe math operations (Solidity 0.8+)
- No admin backdoors in token contract

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **Reown** (WalletConnect) for AppKit SDK
- **OpenZeppelin** for secure smart contracts
- **Hardhat** for development environment
- **Vite** for fast build tooling

---

**Built with ❤️ using WalletConnect, Reown AppKit, Ethers.js v6, React, and Vite**

**WalletConnect Project ID:** `6b87a3c69cbd8b52055d7aef763148d6`
