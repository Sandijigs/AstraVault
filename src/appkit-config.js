import { createAppKit } from '@reown/appkit/react';
import { EthersAdapter } from '@reown/appkit-adapter-ethers';
import { mainnet, sepolia, bscTestnet } from '@reown/appkit/networks';

// Get project ID from environment
const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;

if (!projectId) {
  throw new Error('VITE_WALLETCONNECT_PROJECT_ID is not set');
}

// Metadata for the app
const metadata = {
  name: 'DApp with React - Staking',
  description: 'Staking DApp with ERC20 Token',
  url: 'https://staking-dapp.com',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
};

// Create Ethers adapter
const ethersAdapter = new EthersAdapter();

// Create and export AppKit instance
export const appKit = createAppKit({
  adapters: [ethersAdapter],
  networks: [mainnet, sepolia, bscTestnet],
  metadata,
  projectId,
  features: {
    analytics: true,
    email: false,
    socials: []
  },
  themeMode: 'light'
});

export default appKit;
