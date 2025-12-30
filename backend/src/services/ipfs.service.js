import axios from "axios";
import FormData from "form-data";

export async function uploadToIPFS(buffer) {
  const formData = new FormData();
  formData.append("file", buffer, {
    filename: "evidence"
  });

  const res = await axios.post(
    "https://api.pinata.cloud/pinning/pinFileToIPFS",
    formData,
    {
      maxBodyLength: "Infinity",
      headers: {
        ...formData.getHeaders(),
        pinata_api_key: process.env.PINATA_API_KEY,
        pinata_secret_api_key: process.env.PINATA_API_SECRET
      }
    }
  );

  return res.data.IpfsHash;
}
