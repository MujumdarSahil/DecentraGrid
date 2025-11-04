import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWeb3 } from '../contexts/Web3Context';
import { useAuth } from '../contexts/AuthContext';
import { Zap, User, LogOut, Wallet } from 'lucide-react';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { isConnected, account, connectWallet, disconnectWallet, balance, error, isLoading } = useWeb3();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleWalletConnect = async () => {
    if (!isConnected) {
      await connectWallet();
    } else {
      disconnectWallet();
      toast.success('Wallet disconnected');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <Zap className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">DecentraGrid</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/dashboard" 
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Dashboard
            </Link>
            <Link 
              to="/producer" 
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Producer
            </Link>
            <Link 
              to="/consumer" 
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Consumer
            </Link>
            <Link 
              to="/profile" 
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Profile
            </Link>
          </div>

          {/* Wallet and User Info */}
          <div className="flex items-center space-x-4">
            {/* Wallet Connection */}
            <button
              onClick={handleWalletConnect}
              disabled={isLoading}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                isConnected 
                  ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Wallet className="h-4 w-4" />
              <span className="text-sm font-medium">
                {isLoading ? 'Connecting...' : isConnected ? 'Connected' : 'Connect Wallet'}
              </span>
            </button>

            {/* Account Info */}
            {isConnected && (
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>{formatAddress(account)}</span>
                <span className="text-green-600 font-medium">{balance} EGT</span>
              </div>
            )}

            {/* User Menu */}
            {isAuthenticated && user && (
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <User className="h-4 w-4" />
                  <span>{user.username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-3 py-2 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
