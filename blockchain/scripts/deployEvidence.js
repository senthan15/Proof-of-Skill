import hardhat from "hardhat";
const { ethers } = hardhat;

async function main() {
  const EvidenceRegistry = await ethers.getContractFactory("EvidenceRegistry");
  const contract = await EvidenceRegistry.deploy();
  await contract.waitForDeployment();

  console.log("EvidenceRegistry deployed to:", await contract.getAddress());
}

main().catch(console.error);
