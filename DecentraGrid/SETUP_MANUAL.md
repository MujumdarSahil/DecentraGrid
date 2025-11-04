# 📘 DecentraGrid - Complete Setup & Running Guide

## A Step-by-Step Manual for Setting Up DecentraGrid on a New Laptop

This comprehensive guide will walk you through installing all prerequisites, setting up the project, and running DecentraGrid from scratch on a new Windows laptop.

---

## 📋 Table of Contents

1. [Prerequisites Installation](#prerequisites-installation)
2. [Project Setup](#project-setup)
3. [Configuration](#configuration)
4. [Running the Project](#running-the-project)
5. [MetaMask Configuration](#metamask-configuration)
6. [Testing the Application](#testing-the-application)
7. [Troubleshooting](#troubleshooting)
8. [Quick Reference](#quick-reference)

---

## 🔧 Prerequisites Installation

### Step 1: Install Node.js

1. **Download Node.js**
   - Visit: https://nodejs.org/
   - Download the **LTS (Long Term Support)** version (v18.x or v20.x recommended)
   - Choose the Windows Installer (.msi) for your system (64-bit recommended)

2. **Install Node.js**
   - Double-click the downloaded `.msi` file
   - Click "Next" through the installation wizard
   - ✅ Check "Automatically install the necessary tools" if prompted
   - Click "Install" and wait for installation to complete
   - Click "Finish"

3. **Verify Installation**
   - Open PowerShell (Press `Win + X` and select "Windows PowerShell" or "Terminal")
   - Run the following commands:
   ```powershell
   node --version
   npm --version
   ```
   - You should see version numbers (e.g., `v20.10.0` and `10.2.3`)
   - If you see "command not found", restart your computer and try again

**Expected Output:**
```
v20.10.0
10.2.3
```

---

### Step 2: Install MongoDB

1. **Download MongoDB Community Edition**
   - Visit: https://www.mongodb.com/try/download/community
   - Select:
     - **Version**: Latest stable (7.0 or 6.0)
     - **Platform**: Windows
     - **Package**: MSI
   - Click "Download"

2. **Install MongoDB**
   - Double-click the downloaded `.msi` file
   - Click "Next" through the installation wizard
   - ✅ **IMPORTANT**: Check "Install MongoDB as a Service"
   - ✅ Check "Run service as Network Service user"
   - ✅ Check "Install MongoDB Compass" (GUI tool - optional but helpful)
   - Click "Install" and wait for installation to complete
   - Click "Finish"

3. **Verify MongoDB Installation**
   - Open PowerShell as Administrator (Right-click PowerShell → "Run as Administrator")
   - Run:
   ```powershell
   mongod --version
   ```
   - Check if MongoDB service is running:
   ```powershell
   Get-Service MongoDB
   ```
   - If the service is not running, start it:
   ```powershell
   Start-Service MongoDB
   ```

**Expected Output:**
```
MongoDB shell version v7.0.x
Status: Running
```

4. **Test MongoDB Connection**
   - Open a new PowerShell window
   - Run:
   ```powershell
   mongosh
   ```
   - You should see the MongoDB shell prompt
   - Type `exit` to exit the shell

---

### Step 3: Install Git (Optional but Recommended)

1. **Download Git**
   - Visit: https://git-scm.com/download/win
   - Download will start automatically

2. **Install Git**
   - Double-click the downloaded installer
   - Click "Next" through the installation wizard
   - Use default settings (recommended)
   - Click "Install" and wait for completion
   - Click "Finish"

3. **Verify Installation**
   ```powershell
   git --version
   ```

**Expected Output:**
```
git version 2.42.x
```

---

### Step 4: Install MetaMask Browser Extension

1. **Chrome/Edge Installation**
   - Open Chrome or Microsoft Edge
   - Visit: https://metamask.io/download/
   - Click "Install MetaMask for Chrome" or "Install MetaMask for Edge"
   - Click "Add to Chrome" / "Add to Edge"
   - Click "Add Extension" in the popup

2. **Firefox Installation**
   - Open Firefox
   - Visit: https://metamask.io/download/
   - Click "Install MetaMask for Firefox"
   - Click "Add to Firefox"

3. **Setup MetaMask**
   - Click the MetaMask icon in your browser toolbar
   - Click "Get Started"
   - Click "Create a New Wallet" (for local development, you can skip this and import a test account later)
   - Follow the setup wizard
   - **IMPORTANT**: Save your Secret Recovery Phrase in a secure location
   - Complete the setup

---

### Step 5: Install Visual Studio Code (Optional but Recommended)

1. **Download VS Code**
   - Visit: https://code.visualstudio.com/
   - Click "Download for Windows"
   - Download the installer

2. **Install VS Code**
   - Double-click the downloaded installer
   - Click "Next" through the installation wizard
   - ✅ Check "Add to PATH" (important!)
   - Click "Install" and wait for completion
   - Click "Finish"

---

## 📁 Project Setup

### Step 1: Get the Project Files

**Option A: If you have the project folder**
- Navigate to the project folder in File Explorer
- Copy the entire `DecentraGrid` folder to your desired location (e.g., `C:\Projects\DecentraGrid`)

**Option B: If you have a Git repository**
```powershell
# Navigate to where you want the project
cd C:\Projects

# Clone the repository
git clone <your-repository-url>
cd DecentraGrid
```

**Option C: If you have a ZIP file**
- Extract the ZIP file to your desired location
- Navigate to the extracted folder

### Step 2: Open Project in Terminal

1. **Open PowerShell in Project Directory**
   - Navigate to the project folder in File Explorer
   - Right-click in an empty area
   - Select "Open in Terminal" or "Open PowerShell window here"
   - Or open PowerShell and navigate:
   ```powershell
   cd "C:\Users\YourName\Desktop\New folder\DecentraGrid\DecentraGrid"
   ```

2. **Verify Project Structure**
   ```powershell
   ls
   ```
   You should see:
   - `backend/` folder
   - `frontend/` folder
   - `contracts/` folder
   - `start-local.ps1` file
   - `README.md` file

---

## ⚙️ Configuration

### Step 1: Install Project Dependencies

The project has three separate parts that need dependencies installed:

#### A. Install Contract Dependencies
```powershell
cd contracts
npm install
cd ..
```
**Wait for installation to complete** (this may take 2-5 minutes)

#### B. Install Backend Dependencies
```powershell
cd backend
npm install
cd ..
```
**Wait for installation to complete** (this may take 2-5 minutes)

#### C. Install Frontend Dependencies
```powershell
cd frontend
npm install
cd ..
```
**Wait for installation to complete** (this may take 3-7 minutes)

**Note:** If you see any errors during installation, try:
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

---

### Step 2: Setup Environment Files

#### A. Create Backend Environment File

1. **Copy the example file:**
   ```powershell
   cd backend
   Copy-Item env.example .env
   cd ..
   ```

2. **Edit the .env file:**
   - Open `backend\.env` in a text editor (Notepad, VS Code, etc.)
   - Update the following values:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/decentragrid
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   FRONTEND_URL=http://localhost:3000
   ETHEREUM_NETWORK=localhost
   INFURA_PROJECT_ID=your-infura-project-id
   ETOKEN_CONTRACT_ADDRESS=
   ENERGY_MARKET_CONTRACT_ADDRESS=
   ```
   - **For local development**, set `ETHEREUM_NETWORK=localhost`
   - **Save the file**

#### B. Create Frontend Environment File

1. **Copy the example file:**
   ```powershell
   cd frontend
   Copy-Item env.example .env
   cd ..
   ```

2. **Edit the .env file:**
   - Open `frontend\.env` in a text editor
   - Update the following values:
   ```env
   REACT_APP_ETHEREUM_NETWORK=localhost
   REACT_APP_INFURA_PROJECT_ID=your-infura-project-id
   REACT_APP_ETOKEN_ADDRESS=
   REACT_APP_ENERGY_MARKET_ADDRESS=
   REACT_APP_API_URL=http://localhost:5000
   ```
   - **For local development**, set `REACT_APP_ETHEREUM_NETWORK=localhost`
   - **Save the file**

**Note:** Contract addresses will be automatically filled after deployment.

---

## 🚀 Running the Project

### Method 1: Automated Startup (Recommended)

The project includes a PowerShell script that automates the entire startup process:

1. **Run the Startup Script:**
   ```powershell
   # Make sure you're in the project root directory
   .\start-local.ps1
   ```

2. **What the script does:**
   - ✅ Checks and installs dependencies if needed
   - ✅ Creates and configures .env files
   - ✅ Compiles smart contracts
   - ✅ Starts Hardhat local blockchain node
   - ✅ Deploys contracts to localhost
   - ✅ Starts MongoDB connection check
   - ✅ Starts backend server
   - ✅ Starts frontend development server

3. **Wait for completion:**
   - The script will open multiple PowerShell windows
   - Wait until you see "🎉 DecentraGrid is now running!"
   - This may take 3-5 minutes on first run

---

### Method 2: Manual Startup (Step by Step)

If you prefer to start services manually or the automated script doesn't work:

#### Step 1: Start MongoDB

1. **Check if MongoDB is running:**
   ```powershell
   Get-Service MongoDB
   ```

2. **If not running, start it:**
   ```powershell
   Start-Service MongoDB
   ```

3. **Verify MongoDB is accessible:**
   ```powershell
   mongosh
   # Type 'exit' to exit
   ```

---

#### Step 2: Compile Smart Contracts

1. **Navigate to contracts folder:**
   ```powershell
   cd contracts
   ```

2. **Compile contracts:**
   ```powershell
   npm run compile
   ```

3. **Expected output:**
   ```
   Compiled 2 Solidity files successfully
   ```

4. **Return to project root:**
   ```powershell
   cd ..
   ```

---

#### Step 3: Start Hardhat Local Blockchain Node

1. **Open a NEW PowerShell window** (keep this open!)

2. **Navigate to contracts folder:**
   ```powershell
   cd "C:\Users\YourName\Desktop\New folder\DecentraGrid\DecentraGrid\contracts"
   ```

3. **Start Hardhat node:**
   ```powershell
   npm run node
   ```

4. **Expected output:**
   ```
   Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/
   
   Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
   Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   
   Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
   Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
   ...
   ```

5. **IMPORTANT:** Keep this terminal window open! The Hardhat node must be running.

6. **Copy one of the private keys** (you'll need it for MetaMask later)

---

#### Step 4: Deploy Contracts to Localhost

1. **Open a NEW PowerShell window** (keep the Hardhat node running!)

2. **Navigate to contracts folder:**
   ```powershell
   cd "C:\Users\YourName\Desktop\New folder\DecentraGrid\DecentraGrid\contracts"
   ```

3. **Deploy contracts:**
   ```powershell
   npm run deploy:local
   ```

4. **Expected output:**
   ```
   Deploying EToken contract...
   EToken deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
   Deploying EnergyMarket contract...
   EnergyMarket deployed to: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
   
   === Deployment Summary ===
   EToken Address: 0x5FbDB2315678afecb367f032d93F642f64180aa3
   EnergyMarket Address: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
   ```

5. **The script automatically updates your .env files** with these addresses

6. **Note the contract addresses** (they will be different each time you restart Hardhat node)

---

#### Step 5: Start Backend Server

1. **Open a NEW PowerShell window**

2. **Navigate to backend folder:**
   ```powershell
   cd "C:\Users\YourName\Desktop\New folder\DecentraGrid\DecentraGrid\backend"
   ```

3. **Start backend:**
   ```powershell
   npm run dev
   ```

4. **Expected output:**
   ```
   🚀 DecentraGrid Backend Server running on port 5000
   📊 Health check: http://localhost:5000/api/health
   MongoDB Connected: localhost
   ```

5. **Keep this terminal window open!**

---

#### Step 6: Start Frontend Development Server

1. **Open a NEW PowerShell window**

2. **Navigate to frontend folder:**
   ```powershell
   cd "C:\Users\YourName\Desktop\New folder\DecentraGrid\DecentraGrid\frontend"
   ```

3. **Start frontend:**
   ```powershell
   npm start
   ```

4. **Expected output:**
   ```
   Compiled successfully!
   
   You can now view decentragrid-frontend in the browser.
   
     Local:            http://localhost:3000
     On Your Network:  http://192.168.1.100:3000
   ```

5. **Your browser should automatically open** to http://localhost:3000

6. **Keep this terminal window open!**

---

## 🦊 MetaMask Configuration

### Step 1: Add Hardhat Local Network to MetaMask

1. **Open MetaMask** in your browser (click the extension icon)

2. **Click the network dropdown** (usually shows "Ethereum Mainnet")

3. **Click "Add Network"** → **"Add Network Manually"**

4. **Enter the following details:**
   - **Network Name:** `Hardhat Local`
   - **RPC URL:** `http://127.0.0.1:8545`
   - **Chain ID:** `1337`
   - **Currency Symbol:** `ETH`
   - **Block Explorer URL:** (leave empty)

5. **Click "Save"**

6. **Switch to "Hardhat Local" network** in MetaMask

---

### Step 2: Import Test Account

1. **In MetaMask**, click the account icon (circle with account picture)

2. **Click "Import Account"**

3. **Copy one of the private keys** from the Hardhat node output (from Step 3 above)

   Example:
   ```
   Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   ```

4. **Paste the private key** into MetaMask

5. **Click "Import"**

6. **You should now see an account with 10,000 ETH!** 🎉

---

## 🧪 Testing the Application

### Step 1: Access the Application

1. **Open your browser** and go to: http://localhost:3000

2. **You should see the DecentraGrid homepage**

---

### Step 2: Connect Wallet

1. **Click "Connect Wallet"** in the navbar

2. **MetaMask will pop up** asking for connection

3. **Click "Connect"** or "Next" → "Connect"

4. **Your wallet address should appear** in the navbar

---

### Step 3: Register/Login

1. **Click "Login"** or navigate to the login page

2. **Sign the message** in MetaMask (this authenticates you)

3. **If you're new**, click "Sign up here" and fill in:
   - Username
   - Email
   - User Type (Producer, Consumer, or Both)
   - Profile information

4. **Click "Create Account"** or "Login"

---

### Step 4: Test Producer Flow

1. **Navigate to "Producer" page**

2. **Click "List Energy"** button

3. **Fill in the form:**
   - **Amount:** `100` (kWh)
   - **Price:** `0.1` (EToken per kWh)

4. **Click "List Energy"**

5. **Approve the transaction** in MetaMask

6. **Wait for confirmation** (should be instant on localhost)

7. **You should see your listing** appear on the page

---

### Step 5: Test Consumer Flow

1. **Navigate to "Consumer" page**

2. **Browse available energy listings**

3. **Click on a listing** you want to purchase

4. **Enter amount to purchase** (e.g., `50` kWh)

5. **Click "Purchase"**

6. **Approve the transaction** in MetaMask

7. **Wait for confirmation**

8. **You should see the purchase succeed**

---

### Step 6: Check Dashboard

1. **Navigate to "Dashboard"**

2. **View statistics:**
   - Total energy listed
   - Total energy purchased
   - Your balance
   - Transaction history

---

## 🐛 Troubleshooting

### Issue 1: Port Already in Use

**Error:** `Port 8545/5000/3000 is already in use`

**Solution:**
```powershell
# Find and kill the process using the port (example for port 5000)
netstat -ano | findstr :5000
# Note the PID (last number)
taskkill /PID <PID> /F

# Or restart your computer
```

---

### Issue 2: MongoDB Connection Failed

**Error:** `MongoServerError: connect ECONNREFUSED`

**Solution:**
```powershell
# Check if MongoDB service is running
Get-Service MongoDB

# If not running, start it
Start-Service MongoDB

# If service doesn't exist, reinstall MongoDB
```

---

### Issue 3: Hardhat Node Not Starting

**Error:** `Error: listen EADDRINUSE: address already in use :::8545`

**Solution:**
```powershell
# Kill the process using port 8545
netstat -ano | findstr :8545
taskkill /PID <PID> /F

# Or change the port in hardhat.config.js
```

---

### Issue 4: Contract Deployment Failed

**Error:** `Error: insufficient funds for gas`

**Solution:**
- Make sure Hardhat node is running
- Restart Hardhat node and try again
- Check that you're using `deploy:local` not `deploy:sepolia`

---

### Issue 5: Frontend Shows "Contract addresses not configured"

**Error:** Blank page or error about contract addresses

**Solution:**
1. Make sure contracts are deployed: `cd contracts && npm run deploy:local`
2. Check that `frontend\.env` has contract addresses
3. Restart frontend: Stop (Ctrl+C) and run `npm start` again

---

### Issue 6: MetaMask Connection Issues

**Error:** MetaMask doesn't connect or shows wrong network

**Solution:**
1. Make sure you've added Hardhat Local network to MetaMask
2. Ensure you're on Chain ID 1337
3. Refresh the page after connecting
4. Clear browser cache
5. Make sure Hardhat node is running

---

### Issue 7: npm install Errors

**Error:** Various npm installation errors

**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstall
npm install

# If still failing, try updating npm
npm install -g npm@latest
```

---

### Issue 8: PowerShell Script Execution Policy

**Error:** `cannot be loaded because running scripts is disabled`

**Solution:**
```powershell
# Run PowerShell as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Then try running the script again
.\start-local.ps1
```

---

## 📝 Quick Reference

### Project Structure
```
DecentraGrid/
├── contracts/          # Smart contracts (Solidity)
├── backend/            # Node.js backend API
├── frontend/           # React frontend
└── start-local.ps1    # Automated startup script
```

### Important Ports
- **8545** - Hardhat local blockchain node
- **5000** - Backend API server
- **3000** - Frontend development server
- **27017** - MongoDB database

### Important Commands

**Contracts:**
```powershell
cd contracts
npm run compile          # Compile contracts
npm run node            # Start local blockchain
npm run deploy:local    # Deploy to localhost
```

**Backend:**
```powershell
cd backend
npm run dev            # Start development server
```

**Frontend:**
```powershell
cd frontend
npm start              # Start development server
```

### Environment Files
- `backend/.env` - Backend configuration
- `frontend/.env` - Frontend configuration

### Service Startup Order
1. MongoDB (service)
2. Hardhat node
3. Deploy contracts
4. Backend server
5. Frontend server

### Stopping Services
- Press `Ctrl + C` in each terminal window
- Or close the terminal windows
- Or restart your computer

---

## ✅ Verification Checklist

Before considering setup complete, verify:

- [ ] Node.js installed and working (`node --version`)
- [ ] MongoDB installed and service running
- [ ] All dependencies installed (no errors in npm install)
- [ ] Environment files created (.env in backend and frontend)
- [ ] Contracts compiled successfully
- [ ] Hardhat node running on port 8545
- [ ] Contracts deployed (addresses in .env files)
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] MetaMask configured with Hardhat Local network
- [ ] Test account imported in MetaMask
- [ ] Can connect wallet in browser
- [ ] Can register/login
- [ ] Can list energy (Producer)
- [ ] Can purchase energy (Consumer)

---

## 🎉 Success!

If you've completed all steps and verified the checklist, **DecentraGrid is now running successfully!**

You can now:
- ✅ Trade energy on the local blockchain
- ✅ Test all features without spending real ETH
- ✅ Develop new features
- ✅ Debug and experiment

---

## 📚 Additional Resources

- **Hardhat Documentation:** https://hardhat.org/docs
- **Ethers.js Documentation:** https://docs.ethers.org/
- **React Documentation:** https://react.dev/
- **MongoDB Documentation:** https://www.mongodb.com/docs/
- **MetaMask Documentation:** https://docs.metamask.io/

---

## 🆘 Need Help?

If you encounter issues not covered in this guide:

1. Check the **Troubleshooting** section above
2. Review the **LOCAL_SETUP.md** file
3. Check the **COMPLETE_SETUP_GUIDE.md** file
4. Look at terminal output for error messages
5. Check browser console (F12) for frontend errors

---

**Happy Coding! 🚀**

*Last Updated: 2024*

