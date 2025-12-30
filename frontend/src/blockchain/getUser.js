import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "./contract";

export async function getUser(address) {
  // 🔥 USE JsonRpcProvider (NO ENS AT ALL)
  const provider = new ethers.JsonRpcProvider(
    "http://127.0.0.1:8545"
  );

  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    ABI,
    provider
  );

  return await contract.users(address);
}
