const { JsonRpcProvider, Wallet, formatEther } = require("ethers");
require("dotenv").config();

const provider = new JsonRpcProvider(process.env.ARC_RPC_URL);

async function main() {
  try {
    console.log("🔗 Connecting to Arc Testnet...");
    const network = await provider.getNetwork();
    console.log("✅ Connected!");
    console.log(`Chain ID: ${network.chainId}`);
    console.log(`Network Name: ${network.name}`);

    const blockNumber = await provider.getBlockNumber();
    console.log(`📦 Latest Block: ${blockNumber}`);

    const wallet = new Wallet(process.env.PRIVATE_KEY, provider);
    console.log(`💰 Wallet Address: ${wallet.address}`);

    const balance = await provider.getBalance(wallet.address);
    console.log(`💸 Balance: ${formatEther(balance)} USDC`);
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

main();
