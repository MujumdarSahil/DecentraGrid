import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import web3Service from '../utils/web3';

const Web3Context = createContext();

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
};

export const Web3Provider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState('0');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkConnection();
    
    // Listen for account changes
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, []);

  const checkConnection = async () => {
    try {
      const currentAccount = await web3Service.getAccount();
      if (currentAccount) {
        setAccount(currentAccount);
        setIsConnected(true);
        await updateBalance();
      }
    } catch (error) {
      console.error('Check connection error:', error);
    }
  };

  const connectWallet = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await web3Service.connectWallet();
      if (result.success) {
        setAccount(result.account);
        setIsConnected(true);
        await updateBalance();
        toast.success('Wallet connected successfully!');
      } else {
        const errorMsg = result.error || 'Failed to connect wallet';
        setError(errorMsg);
        console.error('Wallet connection failed:', errorMsg);
        toast.error(`Wallet connection failed: ${errorMsg}`);
      }
    } catch (error) {
      const errorMsg = error.message || 'An unexpected error occurred';
      setError(errorMsg);
      console.error('Wallet connection error:', error);
      toast.error(`Wallet connection error: ${errorMsg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    web3Service.disconnect();
    setAccount(null);
    setIsConnected(false);
    setBalance('0');
    setError(null);
  };

  const updateBalance = async () => {
    try {
      const currentBalance = await web3Service.getBalance();
      setBalance(currentBalance);
    } catch (error) {
      console.error('Update balance error:', error);
    }
  };

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      disconnectWallet();
    } else {
      setAccount(accounts[0]);
      updateBalance();
    }
  };

  const handleChainChanged = (chainId) => {
    // Reload the page when chain changes
    window.location.reload();
  };

  const value = {
    isConnected,
    account,
    balance,
    isLoading,
    error,
    connectWallet,
    disconnectWallet,
    updateBalance,
    web3Service
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
};
