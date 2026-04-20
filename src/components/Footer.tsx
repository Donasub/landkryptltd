import { Building2, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 shadow-md mt-20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-blue-700 dark:text-blue-500" />
              <span className="font-bold text-xl text-gray-900 dark:text-white">LandKrypt</span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 max-w-md">
              Revolutionizing land ownership through blockchain technology. Verify, register, and
              trade land as NFTs with complete transparency and security.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/anthos" className="text-gray-600 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                  Anthos Verification
                </Link>
              </li>
              <li>
                <Link to="/marketplace" className="text-gray-600 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                  NFT Marketplace
                </Link>
              </li>
              <li>
                <Link to="/dao" className="text-gray-600 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                  Governance DAO
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-600 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                  Account Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Help & Resources */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Help & Resources</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                  Community Forum
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 transition duration-200">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © 2025 LandKrypt. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-500 dark:text-gray-400 text-sm hover:text-gray-900 dark:hover:text-gray-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 dark:text-gray-400 text-sm hover:text-gray-900 dark:hover:text-gray-300">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 dark:text-gray-400 text-sm hover:text-gray-900 dark:hover:text-gray-300">
              Legal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;