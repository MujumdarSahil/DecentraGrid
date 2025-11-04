# ⚡ DecentraGrid - Quick Start Guide

## ✅ Project Status: RUNNING

All services are currently running:
- ✅ **MongoDB** - Database service
- ✅ **Hardhat Node** - Local blockchain (port 8545)
- ✅ **Backend API** - Node.js server (port 5000)
- ✅ **Frontend** - React application (port 3000)

---

## 🚀 Access the Application

**Frontend URL:** http://localhost:3000

**Backend API:** http://localhost:5000

**Hardhat Node:** http://localhost:8545

---

## 🦊 MetaMask Setup (Required)

### Step 1: Add Hardhat Local Network

1. Open MetaMask
2. Click network dropdown → "Add Network" → "Add Network Manually"
3. Enter:
   - **Network Name:** `Hardhat Local`
   - **RPC URL:** `http://127.0.0.1:8545`
   - **Chain ID:** `1337`
   - **Currency Symbol:** `ETH`
4. Click "Save"
5. Switch to "Hardhat Local" network

### Step 2: Import Test Account

1. In MetaMask, click account icon → "Import Account"
2. Use one of these private keys from Hardhat node output:
   ```
   0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   ```
3. You'll have 10,000 ETH for testing! 🎉

---

## 📋 Deployed Contracts

**EToken Address:** `0x5FbDB2315678afecb367f032d93F642f64180aa3`

**EnergyMarket Address:** `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`

*Note: These addresses are deterministic and will be the same each time you restart Hardhat node with the same mnemonic.*

---

## 🧪 Testing the Application

1. **Open** http://localhost:3000 in your browser
2. **Connect Wallet** - Click "Connect Wallet" and approve in MetaMask
3. **Register/Login** - Create an account or sign in
4. **As Producer:**
   - Go to Producer page
   - List energy (e.g., 100 kWh at 0.1 EToken/kWh)
   - Approve transaction in MetaMask
5. **As Consumer:**
   - Go to Consumer page
   - Browse listings and purchase energy
   - Approve transaction in MetaMask

---

## 🔄 Restarting Services

If you need to restart:

### Quick Restart (Automated)
```powershell
.\start-local.ps1
```

### Manual Restart

1. **Stop all services** (Close PowerShell windows or Ctrl+C)

2. **Start Hardhat Node:**
   ```powershell
   cd contracts
   npm run node
   ```
   *Keep this window open!*

3. **Deploy Contracts** (in new terminal):
   ```powershell
   cd contracts
   npm run deploy:local
   ```

4. **Start Backend** (in new terminal):
   ```powershell
   cd backend
   npm run dev
   ```

5. **Start Frontend** (in new terminal):
   ```powershell
   cd frontend
   npm start
   ```

---

## 🛑 Stopping Services

- Press `Ctrl + C` in each terminal window
- Or close the PowerShell windows
- MongoDB service will continue running (you can stop it manually if needed)

---

## 📚 Documentation

- **Complete Setup Guide:** [SETUP_MANUAL.md](SETUP_MANUAL.md)
- **Local Development:** [LOCAL_SETUP.md](LOCAL_SETUP.md)
- **Full Documentation:** [COMPLETE_SETUP_GUIDE.md](COMPLETE_SETUP_GUIDE.md)

---

## 🐛 Troubleshooting

### Frontend not loading?
- Check if port 3000 is accessible
- Clear browser cache
- Check browser console (F12) for errors

### Can't connect MetaMask?
- Make sure you've added Hardhat Local network
- Ensure you're on Chain ID 1337
- Refresh the page after connecting

### Transactions failing?
- Make sure Hardhat node is running
- Check that you have ETH in your test account
- Verify contract addresses in .env files

### Backend errors?
- Check MongoDB is running: `Get-Service MongoDB`
- Verify .env file has correct configuration
- Check backend terminal for error messages

---

## 📞 Need Help?

1. Check the **SETUP_MANUAL.md** for detailed instructions
2. Review terminal output for error messages
3. Check browser console (F12) for frontend errors
4. Verify all services are running (see status above)

---

**Happy Trading! ⚡🔋**

*Last Updated: 2024*

