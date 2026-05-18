"use client";

import { useEffect, useState } from "react";
import { getJobs } from "@/lib/api";

interface Transaction {
  id: string;
  jobId: string;
  title: string;
  amount: number;
  status: "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "DISPUTED";
  createdAt: string;
  clientWallet: string;
  workerWallet: string | null;
}

interface TransactionHistoryProps {
  walletAddress: string;
}

const statusColors = {
  OPEN: "text-blue-600",
  IN_PROGRESS: "text-yellow-600",
  COMPLETED: "text-green-600",
  CANCELLED: "text-gray-500",
  DISPUTED: "text-red-600",
};

const statusLabels = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  DISPUTED: "Disputed",
};

export default function TransactionHistory({
  walletAddress,
}: TransactionHistoryProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      // TODO: Implement transaction history fetching
      // 1. Call getJobs() from api.ts
      // 2. Filter jobs where clientWallet or workerWallet matches walletAddress
      // 3. Set transactions in state
      // 4. Handle errors gracefully
      try {
        const jobs = await getJobs();
        const filtered = jobs.filter(
          (job: Transaction) =>
            job.clientWallet === walletAddress ||
            job.workerWallet === walletAddress
        );
        setTransactions(filtered);
      } catch (err) {
        setError("Failed to load transaction history.");
      } finally {
        setLoading(false);
      }
    };

    if (walletAddress) {
      fetchTransactions();
    }
  }, [walletAddress]);

  const formatAmount = (amount: number) => {
    return (amount / 10_000_000).toFixed(2);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="animate-pulse bg-gray-100 rounded-lg h-16 w-full"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-sm text-red-500">{error}</p>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
        <p className="text-gray-500 text-sm">No transactions found.</p>
        <p className="text-gray-400 text-xs mt-1">
          Your escrow activity will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((tx) => (
        <div
          key={tx.id}
          className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex items-center justify-between hover:border-gray-300 transition-colors duration-200"
        >
          <div className="space-y-1">
            <p className="font-medium text-gray-900 text-sm">{tx.title}</p>
            <p className="text-xs text-gray-400">{formatDate(tx.createdAt)}</p>
          </div>
          <div className="text-right space-y-1">
            <p className="font-semibold text-gray-900 text-sm">
              {formatAmount(tx.amount)} USDC
            </p>
            <p
              className={`text-xs font-medium ${
                statusColors[tx.status]
              }`}
            >
              {statusLabels[tx.status]}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}