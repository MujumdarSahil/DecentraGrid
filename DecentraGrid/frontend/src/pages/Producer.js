import React, { useState, useEffect } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { useAuth } from '../contexts/AuthContext';
import { Zap, Plus, Trash2, Edit } from 'lucide-react';
import toast from 'react-hot-toast';

const Producer = () => {
  const { isConnected, account, web3Service } = useWeb3();
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    pricePerKwh: ''
  });

  useEffect(() => {
    if (isConnected && account) {
      fetchUserListings();
    }
  }, [isConnected, account]);

  const fetchUserListings = async () => {
    try {
      setIsLoading(true);
      const userListings = await web3Service.getUserListings(account);
      setListings(userListings);
    } catch (error) {
      console.error('Fetch listings error:', error);
      toast.error('Failed to fetch your listings');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }

    try {
      setIsLoading(true);
      
      const tx = await web3Service.listEnergy(
        parseFloat(formData.amount),
        parseFloat(formData.pricePerKwh)
      );
      
      if (tx.success) {
        toast.success('Energy listed successfully!');
        setFormData({ amount: '', pricePerKwh: '' });
        setShowForm(false);
        await fetchUserListings();
      }
    } catch (error) {
      console.error('List energy error:', error);
      toast.error('Failed to list energy. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelListing = async (listingId) => {
    if (!window.confirm('Are you sure you want to cancel this listing?')) {
      return;
    }

    try {
      setIsLoading(true);
      
      const tx = await web3Service.cancelListing(parseInt(listingId));
      
      if (tx.success) {
        toast.success('Listing cancelled successfully!');
        await fetchUserListings();
      }
    } catch (error) {
      console.error('Cancel listing error:', error);
      toast.error('Failed to cancel listing. Please try again.');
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
        <p className="text-gray-600">Please connect your wallet to access producer features.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Producer Dashboard</h1>
          <p className="text-gray-600 mt-2">List and manage your energy offerings</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>List Energy</span>
        </button>
      </div>

      {/* List Energy Form */}
      {showForm && (
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">List New Energy</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">
                  <Zap className="h-4 w-4 inline mr-1" />
                  Amount (kWh)
                </label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                  min="0.1"
                  step="0.1"
                  className="input-field"
                  placeholder="Enter amount in kWh"
                />
              </div>
              <div>
                <label className="label">Price per kWh (EGT)</label>
                <input
                  type="number"
                  name="pricePerKwh"
                  value={formData.pricePerKwh}
                  onChange={handleInputChange}
                  required
                  min="0.01"
                  step="0.01"
                  className="input-field"
                  placeholder="Enter price per kWh"
                />
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex items-center space-x-2"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>List Energy</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Your Listings */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your Energy Listings</h2>
        
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-8">
            <Zap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No listings yet</h3>
            <p className="text-gray-600">Start by listing your first energy offering</p>
          </div>
        ) : (
          <div className="space-y-4">
            {listings.map((listing) => (
              <div key={listing.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Zap className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {listing.amount} kWh
                      </h3>
                      <p className="text-sm text-gray-600">
                        Listed on {formatDate(listing.timestamp)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      {listing.pricePerKwh} EGT/kWh
                    </p>
                    <p className="text-sm text-gray-600">
                      Total: {(listing.amount * listing.pricePerKwh).toFixed(2)} EGT
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      listing.isActive && !listing.isSold 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {listing.isActive && !listing.isSold ? 'Active' : 'Inactive'}
                    </span>
                    
                    {listing.isActive && !listing.isSold && (
                      <button
                        onClick={() => handleCancelListing(listing.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                        title="Cancel listing"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
                
                {listing.buyer && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      Sold to: {formatAddress(listing.buyer)}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Producer Stats */}
      {user && (
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Your Producer Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {user.energyStats?.totalProduced || 0}
              </p>
              <p className="text-sm text-gray-600">Total Produced (kWh)</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {user.energyStats?.totalSold || 0}
              </p>
              <p className="text-sm text-gray-600">Total Sold (kWh)</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {listings.length}
              </p>
              <p className="text-sm text-gray-600">Active Listings</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Producer;
