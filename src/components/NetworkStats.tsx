import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Users, Zap, Globe } from 'lucide-react';

export const NetworkStats: React.FC = () => {
  const stats = [
    {
      icon: Users,
      label: 'Active Users',
      value: '12,847',
      change: '+5.2%',
      color: 'text-blue-400'
    },
    {
      icon: Zap,
      label: 'Claims Today',
      value: '3,291',
      change: '+12.8%',
      color: 'text-yellow-400'
    },
    {
      icon: Activity,
      label: 'Total Distributed',
      value: '2.4M',
      change: '+8.1%',
      color: 'text-green-400'
    },
    {
      icon: Globe,
      label: 'Network Health',
      value: '99.9%',
      change: 'Stable',
      color: 'text-purple-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-4">
            <stat.icon className={`w-8 h-8 ${stat.color}`} />
            <span className="text-sm text-green-400 font-semibold">{stat.change}</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
          <div className="text-sm text-gray-400">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
};
