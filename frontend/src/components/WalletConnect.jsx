import { connectWallet } from "../blockchain/connectWallet";

export default function WalletConnect({ setAddress }) {
  return (
    <button
      onClick={async () => {
        const addr = await connectWallet();
        setAddress(addr);
      }}
    >
      Connect Wallet
    </button>
  );
}
