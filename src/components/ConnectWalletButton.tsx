import { useWallet } from '../context/WalletContext';
import { Wallet, ChevronDown, LogOut } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const ConnectWalletButton = () => {
  const { isConnected, address, balance, connect, disconnect } = useWallet();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (!isConnected) {
    return (
      <button
        onClick={connect}
        className="flex items-center space-x-2 bg-blue-700 hover:bg-blue-800 text-white py-2 px-4 rounded-md transition duration-200 font-medium"
      >
        <Wallet className="h-5 w-5" />
        <span>Connect Wallet</span>
      </button>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 py-2 px-4 rounded-md transition duration-200 font-medium"
      >
        <Wallet className="h-5 w-5" />
        <span>{truncateAddress(address || '')}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
      </button>

      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-gray-800 rounded-md shadow-lg z-50 py-1 animate-fade-in-down">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">Connected Wallet</p>
            <p className="font-medium text-gray-800 dark:text-gray-200">{truncateAddress(address || '')}</p>
          </div>
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">Balance</p>
            <div className="space-y-1 mt-1">
              <p className="font-medium text-gray-800 dark:text-gray-200">{balance.LKUSD.toFixed(2)} LKUSD</p>
              <p className="font-medium text-gray-800 dark:text-gray-200">{balance.LKST.toFixed(2)} LKST</p>
            </div>
          </div>
          <div className="px-4 py-2">
            <button
              onClick={() => {
                disconnect();
                setIsDropdownOpen(false);
              }}
              className="flex items-center space-x-2 text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 w-full py-2 transition duration-200"
            >
              <LogOut className="h-4 w-4" />
              <span>Disconnect</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConnectWalletButton;