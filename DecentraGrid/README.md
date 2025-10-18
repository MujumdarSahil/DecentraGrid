# 🚀 DecentraGrid - Decentralized Energy Sharing Platform

[![CI/CD Pipeline](https://github.com/MujumdarSahil/DecentraGrid/workflows/CI/CD%20Pipeline/badge.svg)](https://github.com/MujumdarSahil/DecentraGrid/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Solidity](https://img.shields.io/badge/Solidity-^0.8.19-blue.svg)](https://soliditylang.org/)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)

A complete decentralized application (DApp) that enables residential and commercial users to trade energy using blockchain technology. Built with Ethereum smart contracts, React frontend, and Node.js backend.

## 🌟 Features

- **⚡ Energy Trading**: Producers can list energy (kWh) for sale, consumers can purchase energy
- **🔗 Smart Contracts**: Secure transactions handled on Ethereum using Solidity
- **👤 User Management**: Complete authentication system with wallet integration
- **📊 Real-time Updates**: Live energy listings and transaction history
- **🎨 Modern UI**: Responsive design built with React and Tailwind CSS
- **🔐 Security**: Wallet-based authentication and smart contract security

## 🏗️ Architecture

### Smart Contracts (Solidity + Hardhat)
- **EToken.sol**: ERC-20 token for energy trading
- **EnergyMarket.sol**: Main marketplace contract for energy transactions

### Backend (Node.js + Express + MongoDB)
- User authentication and profile management
- Energy statistics and market data
- RESTful API endpoints

### Frontend (React + Tailwind CSS + Ethers.js)
- Modern, responsive user interface
- Web3 wallet integration (MetaMask)
- Real-time energy marketplace

## 📁 Project Structure

```
DecentraGrid/
├── contracts/                 # Smart contracts
│   ├── EnergyMarket.sol      # Main marketplace contract
│   ├── EToken.sol           # Energy token contract
│   ├── hardhat.config.js    # Hardhat configuration
│   └── package.json
├── scripts/
│   └── deploy.js            # Contract deployment script
├── backend/                 # Node.js backend
│   ├── models/              # MongoDB models
│   ├── routes/              # API routes
│   ├── config/              # Database configuration
│   ├── server.js           # Main server file
│   └── package.json
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React contexts
│   │   ├── utils/           # Utility functions
│   │   └── App.js          # Main app component
│   ├── public/              # Static files
│   └── package.json
├── .github/workflows/        # CI/CD pipelines
├── verify_project.sh        # Project verification script
├── test_project.sh          # End-to-end testing script
├── deploy.sh                # Quick deployment script
└── COMPLETE_SETUP_GUIDE.md  # Detailed setup guide
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- MetaMask browser extension
- Infura account (for Ethereum RPC)

### 1. Clone the Repository
```bash
git clone https://github.com/MujumdarSahil/DecentraGrid.git
cd DecentraGrid
```

### 2. Quick Deployment
```bash
# Make scripts executable (Linux/Mac)
chmod +x *.sh

# Run the deployment script
./deploy.sh
```

### 3. Manual Setup
```bash
# Install dependencies
cd contracts && npm install
cd ../backend && npm install
cd ../frontend && npm install

# Setup environment files
cp backend/env.example backend/.env
cp frontend/env.example frontend/.env

# Start services
mongod
cd backend && npm run dev
cd frontend && npm start
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/decentragrid
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:3000
INFURA_PROJECT_ID=your-infura-project-id
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_INFURA_PROJECT_ID=your-infura-project-id
REACT_APP_ETOKEN_ADDRESS=deployed-contract-address
REACT_APP_ENERGY_MARKET_ADDRESS=deployed-contract-address
```

## 🧪 Testing

### Run Verification Script
```bash
./verify_project.sh
```

### Run End-to-End Tests
```bash
./test_project.sh
```

### Manual Testing
```bash
# Test smart contracts
cd contracts && npx hardhat test

# Test backend
cd backend && npm test

# Test frontend
cd frontend && npm test
```

## 📦 Deployment

### Smart Contracts (Sepolia Testnet)
```bash
cd contracts
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

### Backend (Heroku)
```bash
# Install Heroku CLI
npm install -g heroku

# Deploy
heroku create decentragrid-backend
git push heroku main
```

### Frontend (Vercel)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel --prod
```

## 🌐 Live Demo

- **Frontend**: [https://decentragrid.vercel.app](https://decentragrid.vercel.app)
- **Backend API**: [https://decentragrid-backend.herokuapp.com](https://decentragrid-backend.herokuapp.com)
- **Smart Contracts**: [Sepolia Testnet](https://sepolia.etherscan.io/)

## 📊 Usage

### For Producers
1. Connect MetaMask wallet
2. Register/Login to platform
3. Navigate to Producer dashboard
4. List energy with amount and price
5. Monitor sales and manage listings

### For Consumers
1. Connect MetaMask wallet
2. Register/Login to platform
3. Navigate to Consumer dashboard
4. Browse available energy listings
5. Purchase energy using EToken

## 🔐 Security Features

- **Wallet Authentication**: Users authenticate using Ethereum wallet
- **Smart Contract Security**: All transactions handled by audited contracts
- **JWT Tokens**: Secure session management
- **Input Validation**: Comprehensive validation on frontend and backend
- **CORS Protection**: Cross-origin request security

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Branch Strategy
- `main`: Production-ready code
- `development`: Integration branch
- `feature/*`: Individual features
- `hotfix/*`: Critical bug fixes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📖 **Documentation**: [COMPLETE_SETUP_GUIDE.md](COMPLETE_SETUP_GUIDE.md)
- 🐛 **Issues**: [GitHub Issues](https://github.com/MujumdarSahil/DecentraGrid/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/MujumdarSahil/DecentraGrid/discussions)

## 🔮 Roadmap

- [ ] Energy production verification system
- [ ] Advanced analytics and reporting
- [ ] Mobile application
- [ ] Integration with IoT devices
- [ ] Multi-token support
- [ ] Energy credit system
- [ ] Automated energy trading
- [ ] Carbon credit integration

## 👥 Team

- **Sahil Mujumdar** - [@MujumdarSahil](https://github.com/MujumdarSahil)
  - Full-Stack Blockchain Developer
  - Data and Cyber Security Analyst

## 🙏 Acknowledgments

- Ethereum Foundation for the blockchain platform
- OpenZeppelin for smart contract libraries
- React team for the frontend framework
- MongoDB team for the database solution
- Infura for Ethereum infrastructure

---

**Built with ❤️ for the decentralized energy future**

[![GitHub stars](https://img.shields.io/github/stars/MujumdarSahil/DecentraGrid?style=social)](https://github.com/MujumdarSahil/DecentraGrid/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/MujumdarSahil/DecentraGrid?style=social)](https://github.com/MujumdarSahil/DecentraGrid/network)
[![GitHub watchers](https://img.shields.io/github/watchers/MujumdarSahil/DecentraGrid?style=social)](https://github.com/MujumdarSahil/DecentraGrid/watchers)