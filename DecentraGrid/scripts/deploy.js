const hre = require("hardhat");

async function main() {
  console.log("Deploying EToken contract...");
  
  // Deploy EToken
  const EToken = await hre.ethers.getContractFactory("EToken");
  const eToken = await EToken.deploy(1000000); // 1 million initial supply
  
  await eToken.waitForDeployment();
  const eTokenAddress = await eToken.getAddress();
  
  console.log("EToken deployed to:", eTokenAddress);
  
  console.log("Deploying EnergyMarket contract...");
  
  // Deploy EnergyMarket
  const EnergyMarket = await hre.ethers.getContractFactory("EnergyMarket");
  const energyMarket = await EnergyMarket.deploy(eTokenAddress);
  
  await energyMarket.waitForDeployment();
  const energyMarketAddress = await energyMarket.getAddress();
  
  console.log("EnergyMarket deployed to:", energyMarketAddress);
  
  console.log("\n=== Deployment Summary ===");
  console.log("EToken Address:", eTokenAddress);
  console.log("EnergyMarket Address:", energyMarketAddress);
  console.log("\nPlease update your frontend and backend with these addresses!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
