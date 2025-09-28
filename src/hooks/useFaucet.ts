import { useState, useEffect } from 'react';

interface FaucetState {
  dripAmount: string;
  cooldownTime: number;
  timeUntilNextDrip: number;
  totalClaimed: string;
  faucetBalance: string;
  isLoading: boolean;
}

export const useFaucet = (userAddress: string | null) => {
  const [faucet, setFaucet] = useState<FaucetState>({
    dripAmount: '100',
    cooldownTime: 86400, // 24 hours in seconds
    timeUntilNextDrip: 0,
    totalClaimed: '0',
    faucetBalance: '1000000',
    isLoading: false
  });

  const [lastClaimTime, setLastClaimTime] = useState<number>(0);

  useEffect(() => {
    if (!userAddress) return;

    // Mock data based on user address
    const mockTotalClaimed = (Math.random() * 1000).toFixed(2);
    const mockFaucetBalance = (Math.random() * 500000 + 500000).toFixed(2);
    
    setFaucet(prev => ({
      ...prev,
      totalClaimed: mockTotalClaimed,
      faucetBalance: mockFaucetBalance
    }));
  }, [userAddress]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (lastClaimTime > 0) {
        const now = Math.floor(Date.now() / 1000);
        const timePassed = now - lastClaimTime;
        const timeRemaining = Math.max(0, faucet.cooldownTime - timePassed);
        
        setFaucet(prev => ({
          ...prev,
          timeUntilNextDrip: timeRemaining
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastClaimTime, faucet.cooldownTime]);

  const claimTokens = async () => {
    if (faucet.timeUntilNextDrip > 0) return;

    setFaucet(prev => ({ ...prev, isLoading: true }));

    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const now = Math.floor(Date.now() / 1000);
    setLastClaimTime(now);
    
    setFaucet(prev => ({
      ...prev,
      isLoading: false,
      totalClaimed: (parseFloat(prev.totalClaimed) + parseFloat(prev.dripAmount)).toString(),
      faucetBalance: (parseFloat(prev.faucetBalance) - parseFloat(prev.dripAmount)).toString(),
      timeUntilNextDrip: prev.cooldownTime
    }));
  };

  const canClaim = faucet.timeUntilNextDrip === 0 && !faucet.isLoading;

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  return {
    ...faucet,
    canClaim,
    claimTokens,
    formatTime: () => formatTime(faucet.timeUntilNextDrip)
  };
};
