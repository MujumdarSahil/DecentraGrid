import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWeb3 } from '../contexts/Web3Context';
import { useAuth } from '../contexts/AuthContext';
import { Zap, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { isConnected, account, connectWallet, web3Service } = useWeb3();
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }

    setIsLoading(true);
    
    try {
      // Create a message to sign
      const message = `Welcome to DecentraGrid! Please sign this message to authenticate.\n\nWallet: ${account}\nTimestamp: ${Date.now()}`;
      
      // Sign the message
      const signature = await web3Service.signMessage(message);
      
      // Login with signature
      const result = await login(account, signature, message);
      
      if (result.success) {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="flex justify-center">
            <Zap className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Welcome to DecentraGrid
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your account to start trading energy
          </p>
        </div>
        
        <div className="mt-8 space-y-6">
          <div className="card">
            <div className="space-y-4">
              {/* Wallet Connection Status */}
              <div className="text-center">
                {isConnected ? (
                  <div className="space-y-2">
                    <div className="text-green-600 font-medium">
                      ✓ Wallet Connected
                    </div>
                    <div className="text-sm text-gray-600">
                      {account}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-gray-600">
                      Connect your wallet to continue
                    </div>
                    <button
                      onClick={connectWallet}
                      className="btn-primary w-full"
                    >
                      Connect Wallet
                    </button>
                  </div>
                )}
              </div>

              {/* Login Button */}
              {isConnected && (
                <button
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              )}

              {/* Sign Up Link */}
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <Link 
                    to="/signup" 
                    className="font-medium text-blue-600 hover:text-blue-500"
                  >
                    Sign up here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
