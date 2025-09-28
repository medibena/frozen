import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Clock } from 'lucide-react';

export const RecentClaims: React.FC = () => {
  const recentClaims = [
    {
      address: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
      amount: '100',
      timestamp: '2 minutes ago',
      txHash: '0x1234...5678'
    },
    {
      address: '0x8f3CF7ad23Cd3CaDbD9735AFf958023239c6A063',
      amount: '100',
      timestamp: '5 minutes ago',
      txHash: '0x2345...6789'
    },
    {
      address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
      amount: '100',
      timestamp: '8 minutes ago',
      txHash: '0x3456...7890'
    },
    {
      address: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
      amount: '100',
      timestamp: '12 minutes ago',
      txHash: '0x4567...8901'
    }
  ];

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg"
    >
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Clock className="w-5 h-5 text-blue-400" />
        Recent Claims
      </h3>
      
      <div className="space-y-4">
        {recentClaims.map((claim, index) => (
          <motion.div
            key={claim.txHash}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {claim.address.slice(2, 4).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="font-mono text-sm text-white">
                  {formatAddress(claim.address)}
                </div>
                <div className="text-xs text-gray-400">{claim.timestamp}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-green-400 font-semibold">+{claim.amount} TEST</div>
                <div className="text-xs text-gray-400 font-mono">
                  {claim.txHash.slice(0, 6)}...{claim.txHash.slice(-4)}
                </div>
              </div>
              <button className="text-gray-400 hover:text-white transition-colors p-1 rounded">
                <ExternalLink size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <button className="text-blue-400 hover:text-blue-300 text-sm font-semibold transition-colors">
          View all transactions →
        </button>
      </div>
    </motion.div>
  );
};
