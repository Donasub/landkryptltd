import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ChevronDown, Users, PiggyBank, MapPin, Info } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { mockLands } from '../data/mockData';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const StakeModal = ({ land, onClose }: { land: any; onClose: () => void }) => {
  const [amount, setAmount] = useState('');
  const { isConnected, connect, balance } = useWallet();
  
  const handleStake = (e: React.FormEvent) => {
    e.preventDefault();
    
    const stakeAmount = parseFloat(amount);
    if (isNaN(stakeAmount) || stakeAmount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    if (stakeAmount > balance.LKUSD) {
      toast.error('Insufficient balance');
      return;
    }
    
    // In a real app, this would interact with the blockchain
    toast.success(`Successfully staked ${stakeAmount} LKUSD on ${land.title}`);
    onClose();
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4">Stake on {land.title}</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Staking on this land NFT earns you governance tokens (LKST) and a share of future returns.
          </p>
          
          {!isConnected ? (
            <div className="text-center py-4">
              <p className="text-gray-600 dark:text-gray-300 mb-4">Connect your wallet to stake on this property</p>
              <button onClick={connect} className="btn-primary">Connect Wallet</button>
            </div>
          ) : (
            <form onSubmit={handleStake}>
              <div className="mb-6">
                <label htmlFor="stakeAmount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Stake Amount (LKUSD)
                </label>
                <input
                  type="number"
                  id="stakeAmount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input-field"
                  placeholder="Enter amount to stake"
                  min="1"
                  required
                />
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Available: {balance.LKUSD.toFixed(2)} LKUSD
                </p>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-md mb-6">
                <div className="flex items-start">
                  <Info className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      Staking rewards: <span className="font-medium">7% APR</span> in LKST tokens
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1"
                  disabled={!amount || parseFloat(amount) <= 0}
                >
                  Stake Now
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const LandCard = ({ land }: { land: any }) => {
  const [showStakeModal, setShowStakeModal] = useState(false);
  
  return (
    <>
      <motion.div
        whileHover={{ y: -5 }}
        className="card overflow-hidden"
      >
        <div className="relative h-48">
          <img
            src={land.image}
            alt={land.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3 bg-blue-600 text-white text-sm font-medium px-2 py-1 rounded">
            {land.price.toLocaleString()} LKUSD
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-xl font-semibold mb-2">{land.title}</h3>
          <div className="flex items-center text-gray-500 dark:text-gray-400 mb-2">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">{land.location}</span>
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
            {land.description}
          </p>
          
          <div className="flex justify-between items-center mb-4 pt-3 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <PiggyBank className="h-4 w-4 text-blue-500 mr-1" />
              <span className="text-sm font-medium">{land.totalStaked.toLocaleString()} LKUSD staked</span>
            </div>
            <div className="flex items-center">
              <Users className="h-4 w-4 text-blue-500 mr-1" />
              <span className="text-sm font-medium">{land.uniqueStakers} stakers</span>
            </div>
          </div>
          
          <button
            onClick={() => setShowStakeModal(true)}
            className="btn-primary w-full"
          >
            Stake on Property
          </button>
        </div>
      </motion.div>
      
      {showStakeModal && (
        <StakeModal land={land} onClose={() => setShowStakeModal(false)} />
      )}
    </>
  );
};

const Marketplace = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    priceMin: '',
    priceMax: '',
    location: '',
  });
  
  // Filter land NFTs based on search and filters
  const filteredLands = mockLands
    .filter(land => land.status === 'listed')
    .filter(land => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          land.title.toLowerCase().includes(query) ||
          land.location.toLowerCase().includes(query) ||
          land.description.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .filter(land => {
      // Price filter
      const min = filters.priceMin ? parseFloat(filters.priceMin) : 0;
      const max = filters.priceMax ? parseFloat(filters.priceMax) : Infinity;
      return land.price >= min && land.price <= max;
    })
    .filter(land => {
      // Location filter
      if (filters.location) {
        return land.location.toLowerCase().includes(filters.location.toLowerCase());
      }
      return true;
    });
  
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">NFT Marketplace</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Browse, buy, and stake on verified land NFTs
          </p>
        </div>
      </div>
      
      <div className="mb-8">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search by title, location, or description"
            />
          </div>
          
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="btn-secondary flex items-center justify-center md:w-auto"
          >
            <Filter className="h-5 w-5 mr-2" />
            Filters
            <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${filterOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
        
        {filterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-md"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="priceMin" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Min Price (LKUSD)
                </label>
                <input
                  type="number"
                  id="priceMin"
                  name="priceMin"
                  value={filters.priceMin}
                  onChange={handleFilterChange}
                  className="input-field"
                  placeholder="Min price"
                />
              </div>
              <div>
                <label htmlFor="priceMax" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Max Price (LKUSD)
                </label>
                <input
                  type="number"
                  id="priceMax"
                  name="priceMax"
                  value={filters.priceMax}
                  onChange={handleFilterChange}
                  className="input-field"
                  placeholder="Max price"
                />
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                  className="input-field"
                  placeholder="e.g. Miami, FL"
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>
      
      {filteredLands.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLands.map((land) => (
            <LandCard key={land.id} land={land} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">No matching properties found</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setFilters({
                priceMin: '',
                priceMax: '',
                location: '',
              });
            }}
            className="btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Marketplace;