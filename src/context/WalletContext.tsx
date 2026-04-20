import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import toast from 'react-hot-toast';

interface WalletContextType {
  address: string | null;
  isConnected: boolean;
  balance: {
    LKUSD: number;
    LKST: number;
  };
  connect: () => Promise<void>;
  disconnect: () => void;
}

const initialState: WalletContextType = {
  address: null,
  isConnected: false,
  balance: {
    LKUSD: 0,
    LKST: 0,
  },
  connect: async () => {},
  disconnect: () => {},
};

const WalletContext = createContext<WalletContextType>(initialState);

export const useWallet = () => useContext(WalletContext);

export const WalletProvider = ({ children }: { children: ReactNode }) => {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [balance, setBalance] = useState({ LKUSD: 0, LKST: 0 });

  // Load wallet from local storage
  useEffect(() => {
    const savedWallet = localStorage.getItem('wallet');
    if (savedWallet) {
      const parsedWallet = JSON.parse(savedWallet);
      setAddress(parsedWallet.address);
      setIsConnected(true);
      setBalance(parsedWallet.balance);
    }
  }, []);

  const connect = async () => {
    try {
      // Mock wallet connection - in a real app, this would connect to MetaMask or another wallet
      const mockAddress = '0x' + Math.random().toString(16).slice(2, 14).padEnd(40, '0');
      const mockBalance = {
        LKUSD: parseFloat((Math.random() * 100).toFixed(2)),
        LKST: parseFloat((Math.random() * 50).toFixed(2)),
      };
      
      setAddress(mockAddress);
      setIsConnected(true);
      setBalance(mockBalance);
      
      // Save wallet to local storage
      localStorage.setItem('wallet', JSON.stringify({
        address: mockAddress,
        balance: mockBalance,
      }));
      
      toast.success('Wallet connected successfully!');
    } catch (error) {
      console.error('Error connecting wallet:', error);
      toast.error('Failed to connect wallet');
    }
  };

  const disconnect = () => {
    setAddress(null);
    setIsConnected(false);
    setBalance({ LKUSD: 0, LKST: 0 });
    localStorage.removeItem('wallet');
    toast.success('Wallet disconnected');
  };

  return (
    <WalletContext.Provider
      value={{
        address,
        isConnected,
        balance,
        connect,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};