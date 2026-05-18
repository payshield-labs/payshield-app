import * as StellarSdk from "@stellar/stellar-sdk";

// Stellar network configuration
export const STELLAR_NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK || "testnet";
export const STELLAR_RPC_URL =
  process.env.NEXT_PUBLIC_STELLAR_RPC_URL ||
  "https://soroban-testnet.stellar.org";
export const ESCROW_CONTRACT_ID =
  process.env.NEXT_PUBLIC_ESCROW_CONTRACT_ID || "";

// Initialize Soroban RPC server
export const rpc = new StellarSdk.rpc.Server(STELLAR_RPC_URL);

// Network passphrase
export const networkPassphrase =
  STELLAR_NETWORK === "testnet"
    ? StellarSdk.Networks.TESTNET
    : StellarSdk.Networks.PUBLIC;

/**
 * Check if Freighter wallet is installed
 */
export const isFreighterInstalled = (): boolean => {
  return typeof window !== "undefined" && "freighter" in window;
};

/**
 * Get the connected wallet address
 * Returns null if wallet is not connected
 */
export const getWalletAddress = async (): Promise<string | null> => {
  // TODO: Implement Freighter wallet connection
  // 1. Check if Freighter is installed
  // 2. Request access from Freighter
  // 3. Return the public key
  return null;
};

/**
 * Sign a transaction with Freighter wallet
 */
export const signTransaction = async (
  xdr: string
): Promise<string | null> => {
  // TODO: Implement transaction signing
  // 1. Check if Freighter is installed
  // 2. Request Freighter to sign the XDR
  // 3. Return the signed XDR
  return null;
};