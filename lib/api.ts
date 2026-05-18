import axios from "axios";

// Base API client
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Escrow ───────────────────────────────────────────────

/**
 * Create a new escrow job
 */
export const createEscrow = async (data: {
  clientWallet: string;
  amount: number;
  tokenAddress: string;
}) => {
  // TODO: Implement escrow creation API call
  // POST /escrow/create
  const response = await api.post("/escrow/create", data);
  return response.data;
};

/**
 * Release payment to worker
 */
export const releasePayment = async (
  jobId: string,
  clientWallet: string
) => {
  // TODO: Implement payment release API call
  // POST /escrow/release/:id
  const response = await api.post(`/escrow/release/${jobId}`, {
    clientWallet,
  });
  return response.data;
};

/**
 * Cancel an escrow job
 */
export const cancelEscrow = async (
  jobId: string,
  clientWallet: string
) => {
  // TODO: Implement escrow cancellation API call
  // POST /escrow/cancel/:id
  const response = await api.post(`/escrow/cancel/${jobId}`, {
    clientWallet,
  });
  return response.data;
};

/**
 * Get escrow state by job ID
 */
export const getEscrow = async (jobId: string) => {
  // TODO: Implement get escrow API call
  // GET /escrow/:id
  const response = await api.get(`/escrow/${jobId}`);
  return response.data;
};

// ─── Jobs ─────────────────────────────────────────────────

/**
 * Get all open jobs
 */
export const getJobs = async () => {
  // TODO: Implement get jobs API call
  // GET /jobs
  const response = await api.get("/jobs");
  return response.data;
};

/**
 * Get a single job by ID
 */
export const getJob = async (jobId: string) => {
  // TODO: Implement get job API call
  // GET /jobs/:id
  const response = await api.get(`/jobs/${jobId}`);
  return response.data;
};

/**
 * Create a new job listing
 */
export const createJob = async (data: {
  title: string;
  description: string;
  amount: number;
  clientWallet: string;
}) => {
  // TODO: Implement create job API call
  // POST /jobs
  const response = await api.post("/jobs", data);
  return response.data;
};

export default api;