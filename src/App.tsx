import React from 'react';
import { motion } from 'framer-motion';
import { WalletConnection } from './components/WalletConnection';
import { FaucetCard } from './components/FaucetCard';
import { NetworkStats } from './components/NetworkStats';
import { RecentClaims } from './components/RecentClaims';
import { useWallet } from './hooks/useWallet';
import { useFaucet } from './hooks/useFaucet';
import { Droplets, Github, Twitter, MessageCircle } from 'lucide-react';

function App() {
  const wallet = useWallet();
  const faucet = useFaucet(wallet.address);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-6 py-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
              >
                <Droplets size={24} className="text-white" />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold text-white">TestNet Faucet</h1>
                <p className="text-gray-300 text-sm">Free tokens for testing</p>
              </div>
            </div>
            
            <WalletConnection
              address={wallet.address}
              isConnected={wallet.isConnected}
              isConnecting={wallet.isConnecting}
              balance={wallet.balance}
              network={wallet.network}
              onConnect={wallet.connectWallet}
              onDisconnect={wallet.disconnectWallet}
            />
          </div>
        </motion.header>

        <main className="container mx-auto px-6 pb-12">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Get Free Test Tokens
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Claim TEST tokens for development and testing on Sepolia testnet. 
              Perfect for developers building the next generation of DeFi applications.
            </p>
          </motion.div>

          {/* Network Stats */}
          <NetworkStats />

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {wallet.isConnected ? (
                <FaucetCard
                  dripAmount={faucet.dripAmount}
                  timeUntilNextDrip={faucet.timeUntilNextDrip}
                  totalClaimed={faucet.totalClaimed}
                  faucetBalance={faucet.faucetBalance}
                  canClaim={faucet.canClaim}
                  isLoading={faucet.isLoading}
                  formatTime={faucet.formatTime}
                  onClaim={faucet.claimTokens}
                />
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-12 text-center shadow-2xl"
                >
                  <div className="w-24 h-24 bg-gradient-to-r from-gray-600 to-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Droplets size={40} className="text-gray-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Connect Your Wallet</h3>
                  <p className="text-gray-300 mb-8 max-w-md mx-auto">
                    Connect your wallet to start claiming free TEST tokens for development and testing.
                  </p>
                  <motion.button
                    onClick={wallet.connectWallet}
                    disabled={wallet.isConnecting}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {wallet.isConnecting ? 'Connecting...' : 'Connect Wallet'}
                  </motion.button>
                </motion.div>
              )}
            </div>
            
            <div>
              <RecentClaims />
            </div>
          </div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Droplets className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Free Tokens</h3>
              <p className="text-gray-300 text-sm">Get 100 TEST tokens every 24 hours completely free</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Github className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Open Source</h3>
              <p className="text-gray-300 text-sm">Fully open source and transparent smart contracts</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Community</h3>
              <p className="text-gray-300 text-sm">Join our developer community for support and updates</p>
            </div>
          </motion.div>
        </main>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="border-t border-white/10 mt-16"
        >
          <div className="container mx-auto px-6 py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Droplets size={16} className="text-white" />
                </div>
                <span className="text-gray-300">TestNet Faucet</span>
              </div>
              
              <div className="flex items-center gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Github size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/10 text-center text-gray-400 text-sm">
              <p>© 2025 TestNet Faucet. Built for developers, by developers.</p>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;
