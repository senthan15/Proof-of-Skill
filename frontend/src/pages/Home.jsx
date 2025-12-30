import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Proof of Skill</h1>
      <Link to="/register">Go to Registration</Link>
    </div>
  );
}
