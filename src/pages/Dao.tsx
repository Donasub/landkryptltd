import { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Clock, ChevronRight, Check, X, AlertCircle, Users, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { mockProposals, mockLands, getLandById } from '../data/mockData';
import { motion } from 'framer-motion';

const ProposalCard = ({ proposal }: { proposal: any }) => {
  const { isConnected, connect, balance } = useWallet();
  const [showDetails, setShowDetails] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  
  const land = getLandById(proposal.landId);
  const totalVotes = proposal.votesFor + proposal.votesAgainst;
  const forPercentage = totalVotes > 0 ? (proposal.votesFor / totalVotes) * 100 : 0;
  const againstPercentage = totalVotes > 0 ? (proposal.votesAgainst / totalVotes) * 100 : 0;
  
  const remainingTime = () => {
    if (proposal.status !== 'active') return null;
    
    const now = new Date();
    const deadline = new Date(proposal.deadline);
    const diff = deadline.getTime() - now.getTime();
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
      return `${days}d ${hours}h remaining`;
    } else {
      return `${hours}h remaining`;
    }
  };
  
  const getStatusColor = () => {
    switch (proposal.status) {
      case 'active': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'passed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'executed': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };
  
  const handleVote = (support: boolean) => {
    if (!isConnected) {
      connect();
      return;
    }
    
    if (balance.LKST <= 0) {
      toast.error('You need LKST tokens to vote');
      return;
    }
    
    // In a real app, this would interact with the blockchain
    toast.success(`Voted ${support ? 'for' : 'against'} the proposal`);
    setHasVoted(true);
  };
  
  return (
    <div className="card hover:shadow-lg">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold">{proposal.title}</h3>
          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor()}`}>
            {proposal.status.charAt(0).toUpperCase() + proposal.status.slice(1)}
          </span>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {proposal.description}
        </p>
        
        {land && (
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
            <FileText className="h-4 w-4 mr-1" />
            <span>Regarding: {land.title}</span>
          </div>
        )}
        
        <div className="bg-gray-100 dark:bg-gray-700 h-4 rounded-full mb-2 overflow-hidden">
          <div
            className="bg-blue-500 h-full"
            style={{ width: `${forPercentage}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-sm mb-4">
          <span>{forPercentage.toFixed(1)}% For ({proposal.votesFor.toLocaleString()} LKST)</span>
          <span>{againstPercentage.toFixed(1)}% Against ({proposal.votesAgainst.toLocaleString()} LKST)</span>
        </div>
        
        {proposal.status === 'active' && (
          <div className="flex items-center text-sm text-blue-600 dark:text-blue-400 mb-4">
            <Clock className="h-4 w-4 mr-1" />
            <span>{remainingTime()}</span>
          </div>
        )}
        
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-blue-600 dark:text-blue-400 text-sm font-medium flex items-center hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200 mb-4"
        >
          {showDetails ? 'Hide details' : 'Show details'}
          <ChevronRight className={`h-4 w-4 ml-1 transition-transform duration-200 ${showDetails ? 'rotate-90' : ''}`} />
        </button>
        
        {showDetails && (
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-md mb-4 animate-fade-in">
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              {proposal.description}
            </p>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
              <Users className="h-4 w-4 mr-1" />
              <span>Created by: {proposal.creator.slice(0, 6)}...{proposal.creator.slice(-4)}</span>
            </div>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <Clock className="h-4 w-4 mr-1" />
              <span>Deadline: {new Date(proposal.deadline).toLocaleDateString()}</span>
            </div>
          </div>
        )}
        
        {proposal.status === 'active' && !hasVoted && (
          <div className="flex space-x-3">
            <button
              onClick={() => handleVote(true)}
              className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition duration-200"
            >
              <Check className="h-4 w-4 inline mr-1" /> For
            </button>
            <button
              onClick={() => handleVote(false)}
              className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-md transition duration-200"
            >
              <X className="h-4 w-4 inline mr-1" /> Against
            </button>
          </div>
        )}
        
        {proposal.status === 'active' && hasVoted && (
          <div className="text-center py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-md">
            <Check className="h-4 w-4 inline mr-1" /> Vote submitted
          </div>
        )}
      </div>
    </div>
  );
};

const Dao = () => {
  const { isConnected, connect, balance } = useWallet();
  const [activeTab, setActiveTab] = useState<'active' | 'all'>('active');
  
  const filteredProposals = mockProposals.filter(proposal => {
    if (activeTab === 'active') {
      return proposal.status === 'active';
    }
    return true;
  });
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Governance DAO</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Participate in decentralized decision-making for land development
          </p>
        </div>
        
        {isConnected ? (
          <div className="mt-4 md:mt-0 bg-blue-50 dark:bg-blue-900/20 px-4 py-3 rounded-lg">
            <p className="text-sm text-blue-700 dark:text-blue-300">Your voting power</p>
            <p className="text-xl font-semibold text-blue-800 dark:text-blue-200">{balance.LKST.toFixed(2)} LKST</p>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={connect}
            className="mt-4 md:mt-0 btn-primary"
          >
            Connect Wallet to Vote
          </motion.button>
        )}
      </div>
      
      {!isConnected && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-8">
          <div className="flex items-start">
            <AlertCircle className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-1">Wallet connection required</h4>
              <p className="text-sm text-yellow-700 dark:text-yellow-200">
                Connect your wallet to participate in governance. You need LKST tokens to vote on proposals.
              </p>
            </div>
          </div>
        </div>
      )}
      
      <div className="mb-8">
        <div className="flex space-x-4 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('active')}
            className={`py-3 px-4 font-medium text-sm ${
              activeTab === 'active'
                ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Active Proposals
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`py-3 px-4 font-medium text-sm ${
              activeTab === 'all'
                ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            All Proposals
          </button>
        </div>
      </div>
      
      <div className="mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4">How Governance Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-8 h-8 rounded-full flex items-center justify-center mb-3">
                <span className="text-blue-700 dark:text-blue-300 font-semibold">1</span>
              </div>
              <h4 className="font-medium mb-2">Earn Voting Power</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Stake LKUSD on land NFTs in the marketplace to earn LKST governance tokens.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-8 h-8 rounded-full flex items-center justify-center mb-3">
                <span className="text-blue-700 dark:text-blue-300 font-semibold">2</span>
              </div>
              <h4 className="font-medium mb-2">Vote on Proposals</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Use your LKST tokens to vote on active development proposals. One LKST equals one vote.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-8 h-8 rounded-full flex items-center justify-center mb-3">
                <span className="text-blue-700 dark:text-blue-300 font-semibold">3</span>
              </div>
              <h4 className="font-medium mb-2">Earn Rewards</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Receive rewards from successful developments based on your stake and voting activity.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {filteredProposals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProposals.map((proposal) => (
            <ProposalCard key={proposal.id} proposal={proposal} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">No proposals to display</p>
          <p className="text-gray-500 dark:text-gray-400">
            {activeTab === 'active' ? 'There are no active proposals at this time. Check back later or view all proposals.' : 'No proposals have been created yet.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default Dao;