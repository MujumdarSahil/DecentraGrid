const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const network = hre.network.name;
  console.log(`Deploying to network: ${network}\n`);
  
  // Get signers
  const signers = await hre.ethers.getSigners();
  if (signers.length === 0) {
    throw new Error("No signers available. Make sure Hardhat node is running.");
  }
  const deployer = signers[0];
  console.log("Deploying contracts with account:", deployer.address);
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", hre.ethers.formatEther(balance), "ETH\n");
  
  console.log("Deploying EToken contract...");
  
  // Deploy EToken
  const EToken = await hre.ethers.getContractFactory("EToken");
  const eToken = await EToken.connect(deployer).deploy(1000000); // 1 million initial supply
  
  await eToken.waitForDeployment();
  const eTokenAddress = await eToken.getAddress();
  
  console.log("EToken deployed to:", eTokenAddress);
  
  console.log("Deploying EnergyMarket contract...");
  
  // Deploy EnergyMarket
  const EnergyMarket = await hre.ethers.getContractFactory("EnergyMarket");
  const energyMarket = await EnergyMarket.connect(deployer).deploy(eTokenAddress);
  
  await energyMarket.waitForDeployment();
  const energyMarketAddress = await energyMarket.getAddress();
  
  console.log("EnergyMarket deployed to:", energyMarketAddress);
  
  console.log("\n=== Deployment Summary ===");
  console.log("EToken Address:", eTokenAddress);
  console.log("EnergyMarket Address:", energyMarketAddress);
  
  // Save addresses to file
  const addresses = {
    network: network,
    eTokenAddress: eTokenAddress,
    energyMarketAddress: energyMarketAddress,
    deployedAt: new Date().toISOString()
  };
  
  const addressesPath = path.join(__dirname, '..', 'contracts', 'deployment-addresses.json');
  fs.writeFileSync(addressesPath, JSON.stringify(addresses, null, 2));
  console.log(`\nAddresses saved to: ${addressesPath}`);
  
  // Update .env files if they exist
  updateEnvFiles(eTokenAddress, energyMarketAddress);
  
  console.log("\n✅ Deployment complete!");
}

function updateEnvFiles(eTokenAddress, energyMarketAddress) {
  const rootDir = path.join(__dirname, '..');
  
  // Update backend .env
  const backendEnvPath = path.join(rootDir, 'backend', '.env');
  if (fs.existsSync(backendEnvPath)) {
    let backendEnv = fs.readFileSync(backendEnvPath, 'utf8');
    backendEnv = backendEnv.replace(/ETOKEN_CONTRACT_ADDRESS=.*/g, `ETOKEN_CONTRACT_ADDRESS=${eTokenAddress}`);
    backendEnv = backendEnv.replace(/ENERGY_MARKET_CONTRACT_ADDRESS=.*/g, `ENERGY_MARKET_CONTRACT_ADDRESS=${energyMarketAddress}`);
    fs.writeFileSync(backendEnvPath, backendEnv);
    console.log("✅ Updated backend/.env with contract addresses");
  }
  
  // Update frontend .env
  const frontendEnvPath = path.join(rootDir, 'frontend', '.env');
  if (fs.existsSync(frontendEnvPath)) {
    let frontendEnv = fs.readFileSync(frontendEnvPath, 'utf8');
    frontendEnv = frontendEnv.replace(/REACT_APP_ETOKEN_ADDRESS=.*/g, `REACT_APP_ETOKEN_ADDRESS=${eTokenAddress}`);
    frontendEnv = frontendEnv.replace(/REACT_APP_ENERGY_MARKET_ADDRESS=.*/g, `REACT_APP_ENERGY_MARKET_ADDRESS=${energyMarketAddress}`);
    fs.writeFileSync(frontendEnvPath, frontendEnv);
    console.log("✅ Updated frontend/.env with contract addresses");
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
