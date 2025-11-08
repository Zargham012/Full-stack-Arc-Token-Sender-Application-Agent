// server.js
const express = require("express");
const cors = require("cors");
const { JsonRpcProvider, Wallet, parseUnits } = require("ethers");
require("dotenv").config();

// 1️⃣ Initialize Express app
const app = express();

// 2️⃣ Middleware
app.use(cors({ origin: "http://localhost:3000" })); // allow React frontend
app.use(express.json()); // parse JSON bodies

// 3️⃣ Setup provider and wallet
const provider = new JsonRpcProvider(process.env.ARC_RPC_URL);
const wallet = new Wallet(process.env.PRIVATE_KEY, provider);

// 4️⃣ POST endpoint to send Arc tokens
app.post("/api/send", async (req, res) => {
  const { to, amount } = req.body;

  if (!to || !amount) {
    return res.status(400).json({ error: "Missing 'to' or 'amount'." });
  }

  try {
    const tx = await wallet.sendTransaction({
      to,
      value: parseUnits(amount.toString(), 18)
    });

    await tx.wait();
    console.log("✅ Transaction successful:", tx.hash);

    res.json({ success: true, txHash: tx.hash });
  } catch (err) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 5️⃣ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
