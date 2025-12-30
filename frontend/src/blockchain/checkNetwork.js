export async function checkNetwork() {
  const chainId = await window.ethereum.request({
    method: "eth_chainId"
  });

  if (chainId !== "0x7a69") { // 31337
    alert("Please switch MetaMask to Hardhat Local Network");
    return false;
  }

  return true;
}
