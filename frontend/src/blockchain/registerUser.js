import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "./contract";
import { getUser } from "./getUser";

export async function registerUser(role, setStatus) {
  try {
    // 🔹 BrowserProvider ONLY for MetaMask signing
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      ABI,
      signer
    );

    setStatus("Waiting for MetaMask...");
    const tx = await contract.registerUser(role);

    setStatus("Transaction pending...");
    await tx.wait();

    // 🔥 READ using JsonRpcProvider
    const data = await getUser(await signer.getAddress());
    console.log("ON-CHAIN USER DATA:", data);

    setStatus("✅ Registration successful");

  } catch (err) {
    console.error(err);
    setStatus(err.message);
  }
}
