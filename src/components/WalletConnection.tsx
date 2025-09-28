import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, LogOut, Copy, ExternalLink } from 'lucide-react';

interface WalletConnectionProps {
  address: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  balance: string;
  network: string;
  onConnect: () => void;
  onDisconnect: () => void;
}

export const WalletConnection: React.FC<WalletConnectionProps> = ({
  address,
  isConnected,
  isConnecting,
  balance,
  network,
  onConnect,
  onDisconnect
}) => {
  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
    }
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  if (!isConnected) {
    return (
      <motion.button
        onClick={onConnect}
        disabled={isConnecting}
        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Wallet size={20} />
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-lg"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-300">{network}</span>
        </div>
        <button
          onClick={onDisconnect}
          className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
        >
          <LogOut size={16} />
        </button>
      </div>
      
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
          <Wallet size={16} className="text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-white">{formatAddress(address!)}</span>
            <button
              onClick={copyAddress}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Copy size={14} />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <ExternalLink size={14} />
            </button>
          </div>
          <div className="text-xs text-gray-400">{balance} ETH</div>
        </div>
      </div>
    </motion.div>
  );
};
