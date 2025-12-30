import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import SubmitEvidence from "./pages/SubmitEvidence";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/register" element={<Register />} />
      <Route path="/submit-evidence" element={<SubmitEvidence />} />
    </Routes>
  );
}

export default App;
