import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Clock, Coins, TrendingUp } from 'lucide-react';

interface FaucetCardProps {
  dripAmount: string;
  timeUntilNextDrip: number;
  totalClaimed: string;
  faucetBalance: string;
  canClaim: boolean;
  isLoading: boolean;
  formatTime: () => string;
  onClaim: () => void;
}

export const FaucetCard: React.FC<FaucetCardProps> = ({
  dripAmount,
  timeUntilNextDrip,
  totalClaimed,
  faucetBalance,
  canClaim,
  isLoading,
  formatTime,
  onClaim
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl"
    >
      <div className="text-center mb-8">
        <motion.div
          className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
          animate={{ rotate: isLoading ? 360 : 0 }}
          transition={{ duration: 2, repeat: isLoading ? Infinity : 0, ease: "linear" }}
        >
          <Droplets size={32} className="text-white" />
        </motion.div>
        <h2 className="text-3xl font-bold text-white mb-2">Token Faucet</h2>
        <p className="text-gray-300">Claim your free testnet tokens</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <Coins className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">{dripAmount}</div>
          <div className="text-sm text-gray-400">Tokens per claim</div>
        </div>
        
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">{totalClaimed}</div>
          <div className="text-sm text-gray-400">Total claimed</div>
        </div>
        
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <Droplets className="w-8 h-8 text-blue-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">{parseFloat(faucetBalance).toLocaleString()}</div>
          <div className="text-sm text-gray-400">Faucet balance</div>
        </div>
      </div>

      {timeUntilNextDrip > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-orange-500/20 border border-orange-500/30 rounded-xl p-4 mb-6 text-center"
        >
          <Clock className="w-6 h-6 text-orange-400 mx-auto mb-2" />
          <div className="text-orange-300 font-semibold">Next claim available in:</div>
          <div className="text-2xl font-bold text-orange-200 font-mono">{formatTime()}</div>
        </motion.div>
      )}

      <motion.button
        onClick={onClaim}
        disabled={!canClaim}
        className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg ${
          canClaim
            ? 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white hover:shadow-xl'
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
        }`}
        whileHover={canClaim ? { scale: 1.02 } : {}}
        whileTap={canClaim ? { scale: 0.98 } : {}}
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2">
            <motion.div
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            Processing...
          </div>
        ) : canClaim ? (
          `Claim ${dripAmount} TEST Tokens`
        ) : (
          'Claim Unavailable'
        )}
      </motion.button>

      <div className="mt-6 text-center text-sm text-gray-400">
        <p>Cooldown: 24 hours between claims</p>
        <p>Network: Sepolia Testnet</p>
      </div>
    </motion.div>
  );
};
