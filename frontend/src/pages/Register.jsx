import { useState } from "react";
import WalletConnect from "../components/WalletConnect";
import RoleSelector from "../components/RoleSelector";

export default function Register() {
  const [address, setAddress] = useState("");

  return (
    <div>
      <h2>User Registration</h2>
      <WalletConnect setAddress={setAddress} />
      <p>{address}</p>
      <RoleSelector />
    </div>
  );
}
