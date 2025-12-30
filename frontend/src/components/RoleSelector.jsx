import { useState } from "react";
import { registerUser } from "../blockchain/registerUser";

export default function RoleSelector() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(role) {
    setLoading(true);
    await registerUser(role, setStatus);
    setLoading(false);
  }

  return (
    <div>
      <button disabled={loading} onClick={() => handleRegister(1)}>
        Register Candidate
      </button>

      <button disabled={loading} onClick={() => handleRegister(2)}>
        Register Validator
      </button>

      <button disabled={loading} onClick={() => handleRegister(3)}>
        Register Organization
      </button>

      <p>{status}</p>
    </div>
  );
}
