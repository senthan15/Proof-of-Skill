import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "./evidenceContract";

export async function storeEvidence(skill, ipfsHash) {
  if (!window.ethereum) {
    throw new Error("MetaMask not found");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    ABI,
    signer
  );

  const tx = await contract.submitEvidence(skill, ipfsHash);
  await tx.wait();
}
