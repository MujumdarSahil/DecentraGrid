import { ethers } from 'ethers';

// Contract addresses (update these after deployment)
export const ETOKEN_ADDRESS = process.env.REACT_APP_ETOKEN_ADDRESS || '';
export const ENERGY_MARKET_ADDRESS = process.env.REACT_APP_ENERGY_MARKET_ADDRESS || '';

// EToken ABI
const ETOKEN_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address owner) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transferFrom(address from, address to, uint256 amount) returns (bool)",
  "function mint(address to, uint256 amount)",
  "function burn(uint256 amount)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Approval(address indexed owner, address indexed spender, uint256 value)"
];

// EnergyMarket ABI
const ENERGY_MARKET_ABI = [
  "function eToken() view returns (address)",
  "function listEnergy(uint256 _amount, uint256 _pricePerKwh)",
  "function purchaseEnergy(uint256 _listingId, uint256 _amount)",
  "function cancelListing(uint256 _listingId)",
  "function getActiveListings() view returns (tuple(uint256 id, address producer, uint256 amount, uint256 pricePerKwh, uint256 timestamp, bool isActive, bool isSold, address buyer)[])",
  "function getUserListings(address _user) view returns (uint256[])",
  "function getUserTransactions(address _user) view returns (uint256[])",
  "function getListing(uint256 _listingId) view returns (tuple(uint256 id, address producer, uint256 amount, uint256 pricePerKwh, uint256 timestamp, bool isActive, bool isSold, address buyer))",
  "function getTransaction(uint256 _transactionId) view returns (tuple(uint256 listingId, address producer, address consumer, uint256 amount, uint256 totalPrice, uint256 timestamp, bool isCompleted))",
  "event EnergyListed(uint256 indexed listingId, address indexed producer, uint256 amount, uint256 pricePerKwh)",
  "event EnergyPurchased(uint256 indexed listingId, address indexed buyer, uint256 amount, uint256 totalPrice)",
  "event TransactionCompleted(uint256 indexed transactionId)"
];

class Web3Service {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.eTokenContract = null;
    this.energyMarketContract = null;
    this.account = null;
  }

  async connectWallet() {
    try {
      if (typeof window.ethereum === 'undefined') {
        throw new Error('MetaMask not found. Please install MetaMask browser extension.');
      }

      // Check if contract addresses are configured
      if (!ETOKEN_ADDRESS || !ENERGY_MARKET_ADDRESS || ETOKEN_ADDRESS === '' || ENERGY_MARKET_ADDRESS === '') {
        console.error('Contract addresses missing:', { ETOKEN_ADDRESS, ENERGY_MARKET_ADDRESS });
        throw new Error('Contract addresses not configured. Please check your .env file and restart the frontend server.');
      }

      // Request account access
      console.log('Requesting account access...');
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found. Please unlock MetaMask and try again.');
      }

      console.log('Connected account:', accounts[0]);
      
      // Create provider and signer
      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();
      this.account = await this.signer.getAddress();

      // Check network
      const network = await this.provider.getNetwork();
      console.log('Connected to network:', network);
      
      if (network.chainId !== 1337n) {
        console.warn('Warning: You are not connected to Hardhat Local network (Chain ID: 1337). Current Chain ID:', network.chainId);
        // Don't throw error, just warn - user might be on correct network
      }
      
      // Initialize contracts
      console.log('Initializing contracts with addresses:', { ETOKEN_ADDRESS, ENERGY_MARKET_ADDRESS });
      this.eTokenContract = new ethers.Contract(ETOKEN_ADDRESS, ETOKEN_ABI, this.signer);
      this.energyMarketContract = new ethers.Contract(ENERGY_MARKET_ADDRESS, ENERGY_MARKET_ABI, this.signer);
      
      console.log('Wallet connected successfully!');
      
      return {
        success: true,
        account: this.account,
        provider: this.provider
      };
    } catch (error) {
      console.error('Wallet connection error:', error);
      return {
        success: false,
        error: error.message || 'Failed to connect wallet. Please check the console for details.'
      };
    }
  }

  async getAccount() {
    if (this.account) {
      return this.account;
    }
    
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          this.provider = new ethers.BrowserProvider(window.ethereum);
          this.signer = await this.provider.getSigner();
          this.account = accounts[0];
          
          // Initialize contracts
          this.eTokenContract = new ethers.Contract(ETOKEN_ADDRESS, ETOKEN_ABI, this.signer);
          this.energyMarketContract = new ethers.Contract(ENERGY_MARKET_ADDRESS, ENERGY_MARKET_ABI, this.signer);
          
          return this.account;
        }
      } catch (error) {
        console.error('Get account error:', error);
      }
    }
    
    return null;
  }

  async getBalance() {
    if (!this.eTokenContract) return '0';
    try {
      const balance = await this.eTokenContract.balanceOf(this.account);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error('Get balance error:', error);
      return '0';
    }
  }

  async getETokenInfo() {
    if (!this.eTokenContract) return null;
    try {
      const [name, symbol, decimals, totalSupply] = await Promise.all([
        this.eTokenContract.name(),
        this.eTokenContract.symbol(),
        this.eTokenContract.decimals(),
        this.eTokenContract.totalSupply()
      ]);
      
      return {
        name,
        symbol,
        decimals,
        totalSupply: ethers.formatEther(totalSupply)
      };
    } catch (error) {
      console.error('Get EToken info error:', error);
      return null;
    }
  }

  async listEnergy(amount, pricePerKwh) {
    if (!this.energyMarketContract) {
      throw new Error('Contract not initialized');
    }
    
    try {
      const tx = await this.energyMarketContract.listEnergy(amount, pricePerKwh);
      await tx.wait();
      return { success: true, txHash: tx.hash };
    } catch (error) {
      console.error('List energy error:', error);
      throw error;
    }
  }

  async purchaseEnergy(listingId, amount) {
    if (!this.energyMarketContract) {
      throw new Error('Contract not initialized');
    }
    
    try {
      const tx = await this.energyMarketContract.purchaseEnergy(listingId, amount);
      await tx.wait();
      return { success: true, txHash: tx.hash };
    } catch (error) {
      console.error('Purchase energy error:', error);
      throw error;
    }
  }

  async cancelListing(listingId) {
    if (!this.energyMarketContract) {
      throw new Error('Contract not initialized');
    }
    
    try {
      const tx = await this.energyMarketContract.cancelListing(listingId);
      await tx.wait();
      return { success: true, txHash: tx.hash };
    } catch (error) {
      console.error('Cancel listing error:', error);
      throw error;
    }
  }

  async getActiveListings() {
    if (!this.energyMarketContract) {
      throw new Error('Contract not initialized');
    }
    
    try {
      const listings = await this.energyMarketContract.getActiveListings();
      return listings.map(listing => ({
        id: listing.id.toString(),
        producer: listing.producer,
        amount: listing.amount.toString(),
        pricePerKwh: listing.pricePerKwh.toString(),
        timestamp: listing.timestamp.toString(),
        isActive: listing.isActive,
        isSold: listing.isSold,
        buyer: listing.buyer
      }));
    } catch (error) {
      console.error('Get active listings error:', error);
      throw error;
    }
  }

  async getUserListings(userAddress) {
    if (!this.energyMarketContract) {
      throw new Error('Contract not initialized');
    }
    
    try {
      const listingIds = await this.energyMarketContract.getUserListings(userAddress);
      const listings = [];
      
      for (const id of listingIds) {
        const listing = await this.energyMarketContract.getListing(id);
        listings.push({
          id: listing.id.toString(),
          producer: listing.producer,
          amount: listing.amount.toString(),
          pricePerKwh: listing.pricePerKwh.toString(),
          timestamp: listing.timestamp.toString(),
          isActive: listing.isActive,
          isSold: listing.isSold,
          buyer: listing.buyer
        });
      }
      
      return listings;
    } catch (error) {
      console.error('Get user listings error:', error);
      throw error;
    }
  }

  async getUserTransactions(userAddress) {
    if (!this.energyMarketContract) {
      throw new Error('Contract not initialized');
    }
    
    try {
      const transactionIds = await this.energyMarketContract.getUserTransactions(userAddress);
      const transactions = [];
      
      for (const id of transactionIds) {
        const transaction = await this.energyMarketContract.getTransaction(id);
        transactions.push({
          id: transaction.id.toString(),
          listingId: transaction.listingId.toString(),
          producer: transaction.producer,
          consumer: transaction.consumer,
          amount: transaction.amount.toString(),
          totalPrice: transaction.totalPrice.toString(),
          timestamp: transaction.timestamp.toString(),
          isCompleted: transaction.isCompleted
        });
      }
      
      return transactions;
    } catch (error) {
      console.error('Get user transactions error:', error);
      throw error;
    }
  }

  async approveEToken(spender, amount) {
    if (!this.eTokenContract) {
      throw new Error('Contract not initialized');
    }
    
    try {
      const tx = await this.eTokenContract.approve(spender, amount);
      await tx.wait();
      return { success: true, txHash: tx.hash };
    } catch (error) {
      console.error('Approve EToken error:', error);
      throw error;
    }
  }

  async signMessage(message) {
    if (!this.signer) {
      throw new Error('Signer not initialized');
    }
    
    try {
      const signature = await this.signer.signMessage(message);
      return signature;
    } catch (error) {
      console.error('Sign message error:', error);
      throw error;
    }
  }

  disconnect() {
    this.provider = null;
    this.signer = null;
    this.eTokenContract = null;
    this.energyMarketContract = null;
    this.account = null;
  }
}

export default new Web3Service();
