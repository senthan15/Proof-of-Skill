import { storeEvidence } from "../blockchain/storeEvidence";

export default function SubmitEvidence() {

  async function handleUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData
      });

      if (!res.ok) {
        throw new Error("Backend upload failed");
      }

      const data = await res.json();
      console.log("IPFS HASH:", data.ipfsHash);

      await storeEvidence("Skill", data.ipfsHash);

      alert("Evidence submitted successfully");

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  }

  return (
    <div>
      <h2>Submit Evidence</h2>
      <input type="file" onChange={handleUpload} />
    </div>
  );
}
