"use client";

import { useEffect, useState } from "react";
import { getEscrow } from "@/lib/api";

interface EscrowState {
  jobId: string;
  clientWallet: string;
  workerWallet: string | null;
  amount: number;
  status: "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "DISPUTED";
  createdAt: string;
}

interface EscrowStatusProps {
  jobId: string;
}

const statusConfig = {
  OPEN: {
    label: "Open",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
    dot: "bg-yellow-500",
  },
  COMPLETED: {
    label: "Completed",
    color: "bg-green-100 text-green-700 border-green-200",
    dot: "bg-green-500",
  },
  CANCELLED: {
    label: "Cancelled",
    color: "bg-gray-100 text-gray-700 border-gray-200",
    dot: "bg-gray-500",
  },
  DISPUTED: {
    label: "Disputed",
    color: "bg-red-100 text-red-700 border-red-200",
    dot: "bg-red-500",
  },
};

export default function EscrowStatus({ jobId }: EscrowStatusProps) {
  const [escrow, setEscrow] = useState<EscrowState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEscrow = async () => {
      // TODO: Implement escrow state fetching
      // 1. Call getEscrow(jobId) from api.ts
      // 2. Set escrow state
      // 3. Handle errors gracefully
      try {
        const data = await getEscrow(jobId);
        setEscrow(data);
      } catch (err) {
        setError("Failed to load escrow status.");
      } finally {
        setLoading(false);
      }
    };

    fetchEscrow();
  }, [jobId]);

  if (loading) {
    return (
      <div className="animate-pulse bg-gray-100 rounded-lg h-32 w-full" />
    );
  }

  if (error || !escrow) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-sm text-red-500">{error || "Escrow not found."}</p>
      </div>
    );
  }

  const status = statusConfig[escrow.status];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Escrow #{escrow.jobId}</h3>
        <div
          className={`flex items-center gap-2 border rounded-full px-3 py-1 ${status.color}`}
        >
          <div className={`w-2 h-2 rounded-full ${status.dot}`} />
          <span className="text-xs font-medium">{status.label}</span>
        </div>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Client</span>
          <span className="font-mono text-xs">
            {escrow.clientWallet.slice(0, 6)}...{escrow.clientWallet.slice(-4)}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Worker</span>
          <span className="font-mono text-xs">
            {escrow.workerWallet
              ? `${escrow.workerWallet.slice(0, 6)}...${escrow.workerWallet.slice(-4)}`
              : "Not assigned"}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Amount</span>
          <span className="font-semibold text-gray-900">
            {(escrow.amount / 10_000_000).toFixed(2)} USDC
          </span>
        </div>
      </div>
    </div>
  );
}