import { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Wallet, Map, LineChart, ChevronRight, Disc, Landmark, FileText } from 'lucide-react';
import { mockLands, mockStakedNFTs, getLandById } from '../data/mockData';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js';
import { motion } from 'framer-motion';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const StakedNFTCard = ({ stakedNFT }: { stakedNFT: any }) => {
  const land = getLandById(stakedNFT.landId);
  
  if (!land) return null;
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col sm:flex-row">
      <div className="sm:w-1/3 h-40 sm:h-auto">
        <img
          src={land.image}
          alt={land.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 sm:w-2/3">
        <h3 className="text-lg font-semibold mb-1">{land.title}</h3>
        <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-3">
          <Map className="h-4 w-4 mr-1" />
          <span>{land.location}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Staked Amount</p>
            <p className="font-semibold">{stakedNFT.amount.toLocaleString()} LKUSD</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Returns Earned</p>
            <p className="font-semibold text-green-600 dark:text-green-400">{stakedNFT.returns.toLocaleString()} LKST</p>
          </div>
        </div>
        
        <div className="mt-2">
          <a href="#" className="text-blue-600 dark:text-blue-400 text-sm font-medium flex items-center hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200">
            View Development Contract <ChevronRight className="h-4 w-4 ml-1" />
          </a>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { isConnected, connect, address, balance } = useWallet();
  const [activeTab, setActiveTab] = useState<'overview' | 'staked'>('overview');
  
  // Calculate total staked and returns for the connected wallet
  const totalStaked = mockStakedNFTs.reduce((sum, nft) => sum + nft.amount, 0);
  const totalReturns = mockStakedNFTs.reduce((sum, nft) => sum + nft.returns, 0);
  
  // Chart data for returns over time
  const returnsChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Returns (LKST)',
        data: [120, 230, 320, 480, 670, 960],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.3,
        fill: true,
      },
    ],
  };
  
  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };
  
  if (!isConnected) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-10">
        <div className="text-center py-12">
          <Wallet className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
            Connect your wallet to access your dashboard, view your assets, and track your earnings.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={connect}
            className="btn-primary"
          >
            Connect Wallet
          </motion.button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-10">
      <h1 className="text-3xl font-bold mb-8">Account Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">LKUSD Balance</p>
              <p className="text-2xl font-bold">{balance.LKUSD.toFixed(2)}</p>
            </div>
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full">
              <Landmark className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Available for staking and transactions
          </p>
        </motion.div>
        
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">LKST Balance</p>
              <p className="text-2xl font-bold">{balance.LKST.toFixed(2)}</p>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-full">
              <Disc className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Governance tokens for voting on proposals
          </p>
        </motion.div>
        
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Staked</p>
              <p className="text-2xl font-bold">{totalStaked.toLocaleString()} LKUSD</p>
            </div>
            <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full">
              <LineChart className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Across {mockStakedNFTs.length} different land NFTs
          </p>
        </motion.div>
      </div>
      
      <div className="mb-8">
        <div className="flex space-x-4 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 font-medium text-sm ${
              activeTab === 'overview'
                ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('staked')}
            className={`py-3 px-4 font-medium text-sm ${
              activeTab === 'staked'
                ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Staked NFTs
          </button>
        </div>
      </div>
      
      {activeTab === 'overview' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold">Returns Over Time</h3>
                <select className="text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-1 px-2">
                  <option>Last 6 months</option>
                  <option>Last year</option>
                  <option>All time</option>
                </select>
              </div>
              <div className="h-64">
                <Line data={returnsChartData} options={chartOptions} />
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-semibold mb-6">Account Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between pb-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-300">Wallet Address</p>
                  <p className="font-medium">{address?.slice(0, 6)}...{address?.slice(-4)}</p>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-300">Total Staked</p>
                  <p className="font-medium">{totalStaked.toLocaleString()} LKUSD</p>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-300">Total Returns</p>
                  <p className="font-medium text-green-600 dark:text-green-400">{totalReturns.toLocaleString()} LKST</p>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-300">Staked NFTs</p>
                  <p className="font-medium">{mockStakedNFTs.length}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-600 dark:text-gray-300">Annual Yield</p>
                  <p className="font-medium">~7.2%</p>
                </div>
              </div>
              
              <div className="mt-6">
                <button
                  onClick={() => setActiveTab('staked')}
                  className="btn-primary w-full"
                >
                  View My NFTs
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">My Staked NFTs</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total staked: <span className="font-medium">{totalStaked.toLocaleString()} LKUSD</span>
              </p>
            </div>
            
            {mockStakedNFTs.length > 0 ? (
              <div className="space-y-6">
                {mockStakedNFTs.map((stakedNFT) => (
                  <StakedNFTCard key={stakedNFT.id} stakedNFT={stakedNFT} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300 mb-4">You haven't staked on any land NFTs yet</p>
                <button
                  onClick={() => window.location.href = '/marketplace'}
                  className="btn-primary"
                >
                  Explore Marketplace
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;