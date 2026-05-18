"use client";

interface Job {
  id: string;
  title: string;
  description: string;
  amount: number;
  clientWallet: string;
  status: "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "DISPUTED";
  createdAt: string;
}

interface JobCardProps {
  job: Job;
  onAccept?: (jobId: string) => void;
}

export default function JobCard({ job, onAccept }: JobCardProps) {
  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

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

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-sm transition-all duration-200 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-semibold text-gray-900 text-lg leading-tight">
          {job.title}
        </h3>
        <span className="shrink-0 bg-blue-50 text-blue-700 border border-blue-200 text-sm font-semibold px-3 py-1 rounded-full">
          {formatAmount(job.amount)} USDC
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
        {job.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <div className="space-y-1">
          <p className="text-xs text-gray-400">
            Posted by{" "}
            <span className="font-mono text-gray-500">
              {truncateAddress(job.clientWallet)}
            </span>
          </p>
          <p className="text-xs text-gray-400">{formatDate(job.createdAt)}</p>
        </div>

        {job.status === "OPEN" && onAccept && (
          <button
            onClick={() => onAccept(job.id)}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
          >
            Accept Job
          </button>
        )}
      </div>
    </div>
  );
}