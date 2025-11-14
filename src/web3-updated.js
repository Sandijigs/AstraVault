import { BrowserProvider, Contract } from "ethers";
import DummyTokenABI from "../abi/dummyToken.abi.json";
import StakingAbi from "../abi/stakingVault.abi.json";

// Export contract addresses
export const DUMMY_TOKEN_ADDRESS = import.meta.env.VITE_DUMMY_TOKEN_ADDRESS;
export const STAKING_ADDRESS = import.meta.env.VITE_STAKING_ADDRESS;

// Helper function to get provider from AppKit wallet provider
export function getProviderFromWallet(walletProvider) {
  if (!walletProvider) return null;
  return new BrowserProvider(walletProvider);
}

// Helper function to create contract instances
export async function getContracts(walletProvider) {
  if (!walletProvider) {
    throw new Error("No wallet provider available");
  }

  const provider = new BrowserProvider(walletProvider);
  const signer = await provider.getSigner();

  const dummyToken = new Contract(
    DUMMY_TOKEN_ADDRESS,
    DummyTokenABI,
    signer
  );

  const stakingContract = new Contract(
    STAKING_ADDRESS,
    StakingAbi,
    signer
  );

  return {
    provider,
    signer,
    dummyToken,
    stakingContract
  };
}
