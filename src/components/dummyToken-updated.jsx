import { formatEther } from "ethers";
import React, { useEffect, useState } from "react";
import { DUMMY_TOKEN_ADDRESS, getContracts } from "../web3-updated";

const getBalanceAndClaimed = async (account, walletProvider) => {
  const { provider, dummyToken } = await getContracts(walletProvider);
  const [balance, claimed] = await Promise.all([
    dummyToken.balanceOf(account),
    dummyToken.hasClaimed(account),
  ]);
  return [formatEther(balance), claimed];
};

const addDummyTokenToWallet = async () => {
  try {
    // Try to add token through AppKit's wallet provider
    if (window.ethereum) {
      await window.ethereum.request({
        method: "wallet_watchAsset",
        params: {
          type: "ERC20",
          options: {
            address: DUMMY_TOKEN_ADDRESS,
            symbol: "DT",
            decimals: 18,
          },
        },
      });
    }
  } catch (error) {
    console.error("Error adding token to wallet:", error);
  }
};

const DummyToken = ({ account, walletProvider }) => {
  const [balance, setBalance] = useState("");
  const [claimed, setClaimed] = useState(false);
  const [loading, setLoading] = useState(false);

  const claim = async () => {
    if (!walletProvider) {
      alert("Please connect your wallet first");
      return;
    }

    try {
      setLoading(true);
      const { dummyToken } = await getContracts(walletProvider);
      const tx = await dummyToken.claim();
      const receipt = await tx.wait();
      console.log("Claim successful:", receipt);

      // Refresh balance and claimed status
      const [newBalance, newClaimed] = await getBalanceAndClaimed(account, walletProvider);
      setBalance(newBalance);
      setClaimed(newClaimed);
      setLoading(false);
      alert("Successfully claimed 1000 DT!");
    } catch (error) {
      console.error("Error claiming tokens:", error);
      alert("Error claiming tokens: " + error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!walletProvider || !account) return;

    getBalanceAndClaimed(account, walletProvider)
      .then(([balance, claimed]) => {
        setBalance(balance);
        setClaimed(claimed);
      })
      .catch(console.error);
  }, [walletProvider, account]);

  if (!balance) {
    return (
      <div>
        <h2>Dummy Token (DT)</h2>
        <p>Loading token information...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "1rem", border: "1px solid #ddd", borderRadius: "8px", marginBottom: "1rem" }}>
      <h2>Dummy Token (DT)</h2>
      <p>
        <strong>Your DT Balance:</strong> {balance} DT
      </p>
      <p>
        <strong>Contract Address:</strong>{" "}
        <code style={{ fontSize: "0.9em" }}>{DUMMY_TOKEN_ADDRESS}</code>
      </p>
      <div style={{ marginTop: "1rem" }}>
        {claimed ? (
          <p style={{ color: "green" }}>✓ You have already claimed your DT tokens</p>
        ) : (
          <button
            onClick={claim}
            disabled={loading}
            style={{
              padding: "0.5rem 1rem",
              marginRight: "0.5rem",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Claiming..." : "Claim 1000 DT"}
          </button>
        )}
        <button
          onClick={addDummyTokenToWallet}
          style={{ padding: "0.5rem 1rem" }}
        >
          Add DT to Wallet
        </button>
      </div>
    </div>
  );
};

export default DummyToken;
