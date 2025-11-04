import React, { useState, useEffect } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { useAuth } from '../contexts/AuthContext';
import { Zap, ShoppingCart, User, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { ENERGY_MARKET_ADDRESS } from '../utils/web3';

const Consumer = () => {
  const { isConnected, account, web3Service, balance } = useWeb3();
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [purchaseAmount, setPurchaseAmount] = useState({});

  useEffect(() => {
    if (isConnected && account) {
      fetchData();
    }
  }, [isConnected, account]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      
      // Fetch active listings
      const activeListings = await web3Service.getActiveListings();
      setListings(activeListings);
      
      // Fetch user transactions
      const userTransactions = await web3Service.getUserTransactions(account);
      setTransactions(userTransactions);
    } catch (error) {
      console.error('Fetch data error:', error);
      toast.error('Failed to fetch market data');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchase = async (listingId, maxAmount) => {
    const amount = purchaseAmount[listingId] || maxAmount;
    
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    if (amount > maxAmount) {
      toast.error('Amount exceeds available energy');
      return;
    }

    try {
      setIsLoading(true);
      
      // First approve the contract to spend EToken
      const totalPrice = amount * parseFloat(listings.find(l => l.id === listingId)?.pricePerKwh || 0);
      await web3Service.approveEToken(ENERGY_MARKET_ADDRESS, totalPrice);
      
      // Then purchase the energy
      const tx = await web3Service.purchaseEnergy(parseInt(listingId), parseFloat(amount));
      
      if (tx.success) {
        toast.success('Energy purchased successfully!');
        setPurchaseAmount(prev => ({ ...prev, [listingId]: '' }));
        await fetchData();
      }
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error('Failed to purchase energy. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatDate = (timestamp) => {
    return new Date(parseInt(timestamp) * 1000).toLocaleDateString();
  };

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Connect Your Wallet</h2>
        <p className="text-gray-600">Please connect your wallet to access consumer features.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Consumer Dashboard</h1>
        <p className="text-gray-600 mt-2">Browse and purchase energy from producers</p>
      </div>

      {/* Balance Info */}
      <div className="card bg-blue-50 border-blue-200">
        <div className="flex items-center space-x-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Zap className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-blue-600">Your EToken Balance</p>
            <p className="text-2xl font-bold text-blue-900">{balance} EGT</p>
          </div>
        </div>
      </div>

      {/* Available Energy Listings */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Available Energy Listings</h2>
        
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-8">
            <Zap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No energy available</h3>
            <p className="text-gray-600">Check back later for new energy listings</p>
          </div>
        ) : (
          <div className="space-y-4">
            {listings.map((listing) => (
              <div key={listing.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Zap className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {listing.amount} kWh Available
                      </h3>
                      <p className="text-sm text-gray-600">
                        Producer: {formatAddress(listing.producer)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      {listing.pricePerKwh} EGT/kWh
                    </p>
                    <p className="text-sm text-gray-600">
                      Listed on {formatDate(listing.timestamp)}
                    </p>
                  </div>
                </div>
                
                {/* Purchase Form */}
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <label className="label">Amount to Purchase (kWh)</label>
                    <input
                      type="number"
                      value={purchaseAmount[listing.id] || ''}
                      onChange={(e) => setPurchaseAmount(prev => ({
                        ...prev,
                        [listing.id]: e.target.value
                      }))}
                      min="0.1"
                      max={listing.amount}
                      step="0.1"
                      className="input-field"
                      placeholder={`Max: ${listing.amount} kWh`}
                    />
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Total Cost</p>
                    <p className="font-medium text-gray-900">
                      {((purchaseAmount[listing.id] || 0) * listing.pricePerKwh).toFixed(2)} EGT
                    </p>
                  </div>
                  
                  <button
                    onClick={() => handlePurchase(listing.id, listing.amount)}
                    disabled={isLoading || !purchaseAmount[listing.id] || parseFloat(purchaseAmount[listing.id] || 0) <= 0}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>Purchase</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Purchase History */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your Purchase History</h2>
        
        {transactions.length === 0 ? (
          <div className="text-center py-8">
            <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No purchases yet</h3>
            <p className="text-gray-600">Your energy purchase history will appear here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <ShoppingCart className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{transaction.amount} kWh</p>
                    <p className="text-sm text-gray-600">
                      From: {formatAddress(transaction.producer)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{transaction.totalPrice} EGT</p>
                  <p className="text-sm text-gray-600">
                    {formatDate(transaction.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Consumer Stats */}
      {user && (
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Your Consumer Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">
                {user.energyStats?.totalConsumed || 0}
              </p>
              <p className="text-sm text-gray-600">Total Consumed (kWh)</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {user.energyStats?.totalPurchased || 0}
              </p>
              <p className="text-sm text-gray-600">Total Purchased (kWh)</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {transactions.length}
              </p>
              <p className="text-sm text-gray-600">Total Transactions</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Consumer;
