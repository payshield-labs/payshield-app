"use client";

import { useState } from "react";
import { getWalletAddress, isFreighterInstalled } from "@/lib/stellar";

interface WalletConnectProps {
  onConnect: (address: string) => void;
}

export default function WalletConnect({ onConnect }: WalletConnectProps) {
  const [address, setAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConnect = async () => {
    // TODO: Implement wallet connection
    // 1. Check if Freighter is installed
    // 2. Call getWalletAddress()
    // 3. Set address in state
    // 4. Call onConnect callback with address
    setLoading(true);
    setError(null);

    try {
      if (!isFreighterInstalled()) {
        setError("Freighter wallet is not installed. Please install it from freighter.app");
        return;
      }

      const walletAddress = await getWalletAddress();

      if (!walletAddress) {
        setError("Failed to connect wallet. Please try again.");
        return;
      }

      setAddress(walletAddress);
      onConnect(walletAddress);
    } catch (err) {
      setError("An error occurred while connecting your wallet.");
    } finally {
      setLoading(false);
    }
  };

  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <div className="flex flex-col items-center gap-3">
      {address ? (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-2">
          <div className="w-2 h-2 bg-green-500 rounded-full" />
          <span className="text-sm font-medium text-green-700">
            {truncateAddress(address)}
          </span>
        </div>
      ) : (
        <button
          onClick={handleConnect}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
        >
          {loading ? "Connecting..." : "Connect Wallet"}
        </button>
      )}
      {error && (
        <p className="text-sm text-red-500 text-center max-w-xs">{error}</p>
      )}
    </div>
  );
}