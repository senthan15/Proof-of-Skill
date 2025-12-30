import "dotenv/config";
import express from "express";
import cors from "cors";
import ipfsRoutes from "./routes/ipfs.routes.js";

const app = express();
app.use(cors());

app.use("/", ipfsRoutes);

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
