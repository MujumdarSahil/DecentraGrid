import React, { useState, useEffect } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { useAuth } from '../contexts/AuthContext';
import { Zap, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { isConnected, account, balance, web3Service } = useWeb3();
  const { user, isAuthenticated } = useAuth();
  const [marketOverview, setMarketOverview] = useState(null);
  const [activeListings, setActiveListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Fetch market overview
      const overviewResponse = await axios.get('/api/energy/market-overview');
      setMarketOverview(overviewResponse.data.overview);
      
      // Fetch active listings
      if (isConnected) {
        const listings = await web3Service.getActiveListings();
        setActiveListings(listings.slice(0, 5)); // Show only first 5
      }
    } catch (error) {
      console.error('Dashboard data fetch error:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (!isAuthenticated) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to access your dashboard</h2>
        <p className="text-gray-600">Connect your wallet and sign in to view your energy trading dashboard.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.profile?.firstName || user?.username}!
        </h1>
        <p className="text-blue-100">
          Manage your energy trading activities and monitor the market
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Zap className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Your Balance</p>
              <p className="text-2xl font-bold text-gray-900">{balance} EGT</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Energy Produced</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatNumber(user?.energyStats?.totalProduced || 0)} kWh
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Activity className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Energy Consumed</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatNumber(user?.energyStats?.totalConsumed || 0)} kWh
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Sold</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatNumber(user?.energyStats?.totalSold || 0)} kWh
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Market Overview */}
      {marketOverview && (
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Market Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{marketOverview.totalUsers}</p>
              <p className="text-sm text-gray-600">Total Users</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{marketOverview.totalProducers}</p>
              <p className="text-sm text-gray-600">Producers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{marketOverview.totalConsumers}</p>
              <p className="text-sm text-gray-600">Consumers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {formatNumber(marketOverview.totalEnergyProduced)}
              </p>
              <p className="text-sm text-gray-600">Total Energy (kWh)</p>
            </div>
          </div>
        </div>
      )}

      {/* Recent Listings */}
      {activeListings.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Energy Listings</h2>
          <div className="space-y-3">
            {activeListings.map((listing) => (
              <div key={listing.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Zap className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{listing.amount} kWh</p>
                    <p className="text-sm text-gray-600">
                      Producer: {formatAddress(listing.producer)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{listing.pricePerKwh} EGT/kWh</p>
                  <p className="text-sm text-gray-600">
                    Total: {(listing.amount * listing.pricePerKwh).toFixed(2)} EGT
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="/producer"
            className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">List Energy</h3>
                <p className="text-sm text-gray-600">Sell your excess energy</p>
              </div>
            </div>
          </a>
          
          <a
            href="/consumer"
            className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Activity className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Buy Energy</h3>
                <p className="text-sm text-gray-600">Purchase energy from producers</p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
