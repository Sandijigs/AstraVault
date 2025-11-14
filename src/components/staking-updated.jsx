import { formatEther, parseEther } from "ethers";
import React, { useEffect, useState } from "react";
import { STAKING_ADDRESS, getContracts } from "../web3-updated";

const getStakingViews = async (account, walletProvider) => {
  const { stakingContract } = await getContracts(walletProvider);
  const [staked, reward, totalStaked] = await Promise.all([
    stakingContract.stakedOf(account),
    stakingContract.rewardOf(account),
    stakingContract.totalStaked(),
  ]);
  return {
    staked: formatEther(staked),
    reward: formatEther(reward),
    totalStaked: formatEther(totalStaked),
  };
};

const Staking = ({ account, walletProvider }) => {
  const [views, setViews] = useState({});
  const [stakeAmount, setStakeAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [loading, setLoading] = useState("");

  const refreshViews = async () => {
    if (!walletProvider || !account) return;
    try {
      const newViews = await getStakingViews(account, walletProvider);
      setViews(newViews);
    } catch (error) {
      console.error("Error refreshing views:", error);
    }
  };

  const handleStake = async (event) => {
    event.preventDefault();
    if (!walletProvider || !stakeAmount) return;

    try {
      setLoading("staking");
      const amount = parseEther(stakeAmount);
      const { dummyToken, stakingContract } = await getContracts(walletProvider);

      // Check and approve allowance
      const allowance = await dummyToken.allowance(account, STAKING_ADDRESS);
      if (allowance < amount) {
        console.log("Approving tokens...");
        const approveTx = await dummyToken.approve(STAKING_ADDRESS, amount);
        await approveTx.wait();
        console.log("Tokens approved");
      }

      // Stake tokens
      console.log("Staking tokens...");
      const stakeTx = await stakingContract.stake(amount);
      await stakeTx.wait();
      console.log("Tokens staked successfully");

      alert(`Successfully staked ${stakeAmount} DT!`);
      setStakeAmount("");
      await refreshViews();
      setLoading("");
    } catch (error) {
      console.error("Error staking:", error);
      alert("Error staking tokens: " + error.message);
      setLoading("");
    }
  };

  const handleWithdraw = async (event) => {
    event.preventDefault();
    if (!walletProvider || !withdrawAmount) return;

    try {
      setLoading("withdrawing");
      const amount = parseEther(withdrawAmount);
      const { stakingContract } = await getContracts(walletProvider);

      const tx = await stakingContract.withdraw(amount);
      await tx.wait();

      alert(`Successfully withdrew ${withdrawAmount} DT!`);
      setWithdrawAmount("");
      await refreshViews();
      setLoading("");
    } catch (error) {
      console.error("Error withdrawing:", error);
      alert("Error withdrawing tokens: " + error.message);
      setLoading("");
    }
  };

  const handleClaimReward = async () => {
    if (!walletProvider) return;

    try {
      setLoading("claiming");
      const { stakingContract } = await getContracts(walletProvider);

      const tx = await stakingContract.claimReward();
      await tx.wait();

      alert("Successfully claimed your rewards!");
      await refreshViews();
      setLoading("");
    } catch (error) {
      console.error("Error claiming reward:", error);
      alert("Error claiming reward: " + error.message);
      setLoading("");
    }
  };

  useEffect(() => {
    refreshViews();
  }, [account, walletProvider]);

  if (!views.staked) {
    return (
      <div>
        <h2>Staking Vault</h2>
        <p>Loading staking information...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "1rem", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2>Staking Vault</h2>
      <p>
        <strong>Your Staked Amount:</strong> {views.staked} DT
      </p>
      <p>
        <strong>Your Pending Rewards:</strong> {views.reward} DT
      </p>
      <p>
        <strong>Total Staked in Vault:</strong> {views.totalStaked} DT
      </p>
      <p>
        <strong>Contract Address:</strong>{" "}
        <code style={{ fontSize: "0.9em" }}>{STAKING_ADDRESS}</code>
      </p>

      <div style={{ display: "flex", gap: "1rem", marginTop: "1rem", flexWrap: "wrap" }}>
        <form onSubmit={handleStake} style={{ flex: "1", minWidth: "200px" }}>
          <label htmlFor="stake" style={{ display: "block", marginBottom: "0.5rem" }}>
            <strong>Stake Tokens</strong>
          </label>
          <input
            id="stake"
            type="number"
            step="0.01"
            placeholder="0.0"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginBottom: "0.5rem" }}
          />
          <button
            type="submit"
            disabled={loading === "staking" || !stakeAmount}
            style={{
              padding: "0.5rem 1rem",
              cursor: loading === "staking" || !stakeAmount ? "not-allowed" : "pointer",
            }}
          >
            {loading === "staking" ? "Staking..." : "Stake DT"}
          </button>
        </form>

        <form onSubmit={handleWithdraw} style={{ flex: "1", minWidth: "200px" }}>
          <label htmlFor="withdraw" style={{ display: "block", marginBottom: "0.5rem" }}>
            <strong>Withdraw Tokens</strong>
          </label>
          <input
            id="withdraw"
            type="number"
            step="0.01"
            placeholder="0.0"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginBottom: "0.5rem" }}
          />
          <button
            type="submit"
            disabled={loading === "withdrawing" || !withdrawAmount}
            style={{
              padding: "0.5rem 1rem",
              cursor: loading === "withdrawing" || !withdrawAmount ? "not-allowed" : "pointer",
            }}
          >
            {loading === "withdrawing" ? "Withdrawing..." : "Withdraw DT"}
          </button>
        </form>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={handleClaimReward}
          disabled={loading === "claiming" || parseFloat(views.reward) === 0}
          style={{
            padding: "0.5rem 1rem",
            cursor: loading === "claiming" || parseFloat(views.reward) === 0 ? "not-allowed" : "pointer",
          }}
        >
          {loading === "claiming" ? "Claiming..." : "Claim Rewards"}
        </button>
      </div>
    </div>
  );
};

export default Staking;
