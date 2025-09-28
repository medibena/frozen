import { useState, useEffect } from 'react';

interface WalletState {
  address: string | null;
  isConnected: boolean;
  balance: string;
  network: string;
}

export const useWallet = () => {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    isConnected: false,
    balance: '0',
    network: 'Sepolia Testnet'
  });

  const [isConnecting, setIsConnecting] = useState(false);

  // Mock wallet connection for demo
  const connectWallet = async () => {
    setIsConnecting(true);
    
    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock wallet address
    const mockAddress = '0x' + Math.random().toString(16).substr(2, 40);
    const mockBalance = (Math.random() * 10).toFixed(4);
    
    setWallet({
      address: mockAddress,
      isConnected: true,
      balance: mockBalance,
      network: 'Sepolia Testnet'
    });
    
    setIsConnecting(false);
  };

  const disconnectWallet = () => {
    setWallet({
      address: null,
      isConnected: false,
      balance: '0',
      network: 'Sepolia Testnet'
    });
  };

  return {
    ...wallet,
    isConnecting,
    connectWallet,
    disconnectWallet
  };
};
