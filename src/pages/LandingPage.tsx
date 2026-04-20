import { useNavigate } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { ArrowRight, Shield, LineChart, Files, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const { connect, isConnected } = useWallet();
  const navigate = useNavigate();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const features = [
    {
      icon: <Shield className="h-10 w-10 text-blue-500" />,
      title: "Digital Verification",
      description: "Secure document verification using blockchain technology and our advanced Anthos system.",
      link: "/blog/future-of-land-verification",
      delay: 0.3
    },
    {
      icon: <Building2 className="h-10 w-10 text-blue-500" />,
      title: "Global NFT Platform",
      description: "Transform verified land titles into tradable NFTs, accessible to investors worldwide.",
      link: "/blog/nfts-transforming-real-estate",
      delay: 0.4
    },
    {
      icon: <LineChart className="h-10 w-10 text-blue-500" />,
      title: "Smart Investment",
      description: "Stake on land NFTs and earn rewards through property development and appreciation.",
      link: "/blog/smart-investment-strategies",
      delay: 0.5
    },
    {
      icon: <Files className="h-10 w-10 text-blue-500" />,
      title: "Community Governance",
      description: "Participate in property development decisions through our decentralized governance system.",
      link: "/blog/power-of-community-governance",
      delay: 0.6
    }
  ];

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/90" />
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg')] bg-cover bg-center mix-blend-overlay" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
              Revolutionizing Land <span className="text-blue-300">Ownership</span> Through Blockchain
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto lg:mx-0 mb-8">
              Secure, verify, and trade land assets globally with blockchain technology. 
              From Lagos to London, transform how you own and invest in real estate.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              {!isConnected ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={connect}
                  className="btn-primary bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium"
                >
                  Connect Wallet
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/dashboard')}
                  className="btn-primary bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium"
                >
                  My Dashboard
                </motion.button>
              )}
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/marketplace')}
                className="btn-secondary border-2 border-white/20 bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-md text-lg font-medium"
              >
                Explore Marketplace
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How LandKrypt Works</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A global platform revolutionizing land ownership and investment through blockchain technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: feature.delay }}
              className="card p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{feature.description}</p>
              <Link
                to={feature.link}
                className="flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300"
              >
                Learn more <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-50 dark:bg-blue-900/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="px-6 py-12 sm:px-12 lg:px-16 flex flex-col lg:flex-row items-center justify-between">
              <div className="text-center lg:text-left mb-8 lg:mb-0">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to transform land ownership?</h2>
                <p className="text-blue-100 text-lg max-w-2xl">
                  Join property owners and investors from Lagos to Dubai already using LandKrypt to secure, verify, and trade land assets globally.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/anthos')}
                  className="btn-primary bg-white text-blue-700 hover:bg-blue-50 px-8 py-3 rounded-md text-lg font-medium"
                >
                  Verify My Land
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/marketplace')}
                  className="btn-secondary border-2 border-white/30 bg-transparent hover:bg-white/10 text-white px-8 py-3 rounded-md text-lg font-medium"
                >
                  Explore Properties
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;