import { formatEther } from "ethers";
import React, { useEffect, useState } from "react";
import { useAppKitAccount, useAppKitProvider } from "@reown/appkit/react";
import DummyToken from "./components/dummyToken-updated";
import Staking from "./components/staking-updated";
import { getProviderFromWallet } from "./web3-updated";
import "./appkit-config"; // Import AppKit configuration

const Balance = ({ account, walletProvider }) => {
  const [balance, setBalance] = useState("");

  useEffect(() => {
    const getBalance = async () => {
      if (!walletProvider || !account) return;

      const provider = getProviderFromWallet(walletProvider);
      if (!provider) return;

      const balance = await provider.getBalance(account);
      return formatEther(balance);
    };
    getBalance().then(setBalance).catch(console.error);
  }, [account, walletProvider]);

  if (!balance) {
    return <p>Loading balance...</p>;
  }
  return <p>Balance: {balance} ETH</p>;
};

function App() {
  // AppKit hooks
  const { address, isConnected } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider("eip155");

  return (
    <div style={{ padding: "2rem" }}>
      <h1>dApp with React - Staking Platform</h1>

      {/* AppKit connect button */}
      <div style={{ margin: "1rem 0" }}>
        <appkit-button />
      </div>

      {isConnected && address ? (
        <>
          <p>
            Account: <code style={{ display: "inline" }}>{address}</code>
          </p>
          <Balance account={address} walletProvider={walletProvider} />
          <hr />
          <DummyToken account={address} walletProvider={walletProvider} />
          <hr />
          <Staking account={address} walletProvider={walletProvider} />
        </>
      ) : (
        <div>
          <p>Please connect your wallet to use the staking platform</p>
        </div>
      )}
    </div>
  );
}

export default App;
