import express from "express";
import multer from "multer";
import { uploadToIPFS } from "../services/ipfs.service.js";

const router = express.Router();
const upload = multer();

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file received" });
    }

    const cid = await uploadToIPFS(req.file.buffer);
    console.log("REAL IPFS CID:", cid);

    res.json({ ipfsHash: cid });
  } catch (err) {
    console.error("IPFS ERROR:", err.message);
    res.status(500).json({ error: "IPFS upload failed" });
  }
});

export default router;
