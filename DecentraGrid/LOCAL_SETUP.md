# 🚀 DecentraGrid Local Development Setup Guide

This guide will help you set up DecentraGrid for local development on Windows.

## 📋 Prerequisites

Before starting, ensure you have:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community)
- **MetaMask** browser extension - [Download](https://metamask.io/)
- **Git** (optional) - [Download](https://git-scm.com/)

## 🔧 Quick Start (Automated)

### Step 1: Run the Startup Script

Open PowerShell in the project root directory and run:

```powershell
.\start-local.ps1
```

This script will:
- ✅ Install all dependencies
- ✅ Create and configure .env files
- ✅ Compile smart contracts
- ✅ Start Hardhat local blockchain node
- ✅ Deploy contracts to localhost
- ✅ Start backend server
- ✅ Start frontend development server

### Step 2: Configure MetaMask for Local Network

1. Open MetaMask in your browser
2. Click the network dropdown (usually shows "Ethereum Mainnet")
3. Click "Add Network" → "Add Network Manually"
4. Enter the following details:
   - **Network Name**: `Hardhat Local`
   - **RPC URL**: `http://127.0.0.1:8545`
   - **Chain ID**: `1337`
   - **Currency Symbol**: `ETH`
   - **Block Explorer URL**: (leave empty)
5. Click "Save"

### Step 3: Import Test Account

1. When you start Hardhat node, it will display test accounts with private keys
2. In MetaMask, click the account icon → "Import Account"
3. Copy one of the private keys from the Hardhat node output
4. Paste it and click "Import"
5. You should now see an account with 10,000 ETH for testing!

### Step 4: Access the Application

1. Open your browser and go to: http://localhost:3000
2. Click "Connect Wallet" in the navbar
3. Approve the MetaMask connection
4. Start using DecentraGrid!

## 🛠️ Manual Setup (Step by Step)

If you prefer to set up manually or the automated script doesn't work:

### Step 1: Install Dependencies

```powershell
# Install contract dependencies
cd contracts
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Step 2: Setup Environment Files

```powershell
# Copy environment examples
Copy-Item backend\env.example backend\.env
Copy-Item frontend\env.example frontend\.env
```

Edit `backend\.env` and ensure:
```env
ETHEREUM_NETWORK=localhost
```

Edit `frontend\.env` and ensure:
```env
REACT_APP_ETHEREUM_NETWORK=localhost
```

### Step 3: Compile Smart Contracts

```powershell
cd contracts
npm run compile
cd ..
```

### Step 4: Start Hardhat Local Node

```powershell
cd contracts
npm run node
```

**Keep this terminal open!** The Hardhat node must be running for the application to work.

### Step 5: Deploy Contracts (in a new terminal)

```powershell
cd contracts
npm run deploy:local
```

This will:
- Deploy contracts to localhost
- Save addresses to `deployment-addresses.json`
- Automatically update backend and frontend .env files

### Step 6: Start MongoDB

Make sure MongoDB is running. You can start it with:

```powershell
# If MongoDB is installed as a service, it should start automatically
# Or start it manually:
mongod
```

### Step 7: Start Backend (in a new terminal)

```powershell
cd backend
npm run dev
```

Backend will be available at: http://localhost:5000

### Step 8: Start Frontend (in a new terminal)

```powershell
cd frontend
npm start
```

Frontend will open automatically at: http://localhost:3000

## 🔍 Troubleshooting

### Issue: "Insufficient balance" or "Insufficient funds for gas"

**Solution**: This happens when trying to deploy to Sepolia without test ETH. Use localhost instead:
- Make sure you're using `localhost` network in hardhat.config.js
- Use `npm run deploy:local` instead of deploying to Sepolia
- Ensure Hardhat node is running on port 8545

### Issue: Frontend shows "Contract addresses not configured"

**Solution**: 
1. Make sure contracts are deployed: `npm run deploy:local`
2. Check that `frontend\.env` has contract addresses set
3. Restart the frontend development server

### Issue: "Cannot connect to Hardhat node"

**Solution**:
1. Ensure Hardhat node is running: `cd contracts && npm run node`
2. Check that port 8545 is not blocked by firewall
3. Verify the node output shows it's listening on port 8545

### Issue: Backend can't connect to MongoDB

**Solution**:
1. Make sure MongoDB is installed and running
2. Check MongoDB service: Open Services (services.msc) and look for "MongoDB"
3. Verify connection string in `backend\.env`: `MONGODB_URI=mongodb://localhost:27017/decentragrid`

### Issue: MetaMask doesn't connect

**Solution**:
1. Make sure you've added the Hardhat Local network to MetaMask
2. Ensure you're on Chain ID 1337
3. Try refreshing the page after connecting
4. Check browser console for errors

### Issue: Port already in use

**Solution**:
- **Port 8545 (Hardhat)**: Stop any existing Hardhat node or change port in config
- **Port 5000 (Backend)**: Stop any process using port 5000 or change PORT in backend/.env
- **Port 3000 (Frontend)**: Stop any React app or close the browser tab

## 📝 Hardhat Test Accounts

When you start Hardhat node, it displays test accounts like:

```
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
```

**Use these private keys to import accounts in MetaMask for testing!**

## 🎯 Testing the Complete Flow

1. **Connect Wallet**: Click "Connect Wallet" and approve in MetaMask
2. **Register**: Create a new account with your wallet address
3. **As Producer**: 
   - Go to Producer page
   - List energy with amount and price
   - Approve transaction in MetaMask
4. **As Consumer**:
   - Go to Consumer page
   - Browse available listings
   - Purchase energy
   - Approve transaction in MetaMask

## 🔄 Restarting Services

If you need to restart:

1. **Stop all services**: Close all terminal windows
2. **Restart Hardhat node**: `cd contracts && npm run node`
3. **Redeploy contracts**: In a new terminal, `cd contracts && npm run deploy:local`
4. **Start backend**: `cd backend && npm run dev`
5. **Start frontend**: `cd frontend && npm start`

## 📚 Additional Resources

- [Hardhat Documentation](https://hardhat.org/docs)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)

## 💡 Tips

- Always keep the Hardhat node running while developing
- Contract addresses are saved automatically to `.env` files after deployment
- Use Hardhat's test accounts for development (they have unlimited ETH)
- Check browser console and terminal output for error messages
- Clear browser cache if you experience connection issues

---

**Need help?** Check the main [README.md](README.md) or [COMPLETE_SETUP_GUIDE.md](COMPLETE_SETUP_GUIDE.md) for more information.
