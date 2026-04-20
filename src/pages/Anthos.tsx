import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Upload, ChevronRight, Check, AlertTriangle, HelpCircle } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { mockLands } from '../data/mockData';

const Anthos = () => {
  const { isConnected, connect } = useWallet();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    size: '',
    description: '',
    price: '',
    mintNFT: true,
    listNFT: true
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step === 1) {
      if (!file) {
        toast.error('Please upload a document first');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      // In a real app, this would submit to the blockchain
      toast.success('Verification request submitted successfully!');
      setStep(3);
    }
  };

  const handleMint = () => {
    toast.success('NFT minted and listed successfully!');
    navigate('/marketplace');
  };

  // Sample pending verification documents from mock data
  const pendingDocuments = mockLands.filter(land => land.status === 'pending');

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Upload Land Documentation</h2>
            <div className="mb-6">
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-200" onClick={() => document.getElementById('fileInput')?.click()}>
                <Upload className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
                <p className="text-gray-700 dark:text-gray-300 mb-2">Drag and drop your document here, or click to browse</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Supports PDF, JPG, PNG (Max 10MB)</p>
                <input
                  id="fileInput"
                  type="file"
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                />
              </div>
              {file && (
                <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-green-700 dark:text-green-300">{file.name} uploaded successfully</span>
                </div>
              )}
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-md mb-6">
              <div className="flex items-start">
                <HelpCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-1">What documents are accepted?</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-200">
                    We accept land deeds, property titles, surveyors reports, and official land registry documents. All documents must be legally valid and up-to-date.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="btn-primary flex items-center"
                disabled={!file}
              >
                Continue <ChevronRight className="ml-1 h-5 w-5" />
              </motion.button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Property Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Property Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g. Oceanfront Villa"
                  required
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
                  value={formData.location}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g. Miami, FL"
                  required
                />
              </div>
              <div>
                <label htmlFor="size" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Property Size
                </label>
                <input
                  type="text"
                  id="size"
                  name="size"
                  value={formData.size}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g. 2.5 acres"
                  required
                />
              </div>
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Estimated Value (LKUSD)
                </label>
                <input
                  type="text"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g. 250000"
                  required
                />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Property Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="input-field"
                placeholder="Describe your property including key features, condition, etc."
                required
              />
            </div>
            <div className="flex space-x-6 mb-6">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="mintNFT"
                  name="mintNFT"
                  checked={formData.mintNFT}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 rounded transition"
                />
                <label htmlFor="mintNFT" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  Mint as NFT after verification
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="listNFT"
                  name="listNFT"
                  checked={formData.listNFT}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 rounded transition"
                />
                <label htmlFor="listNFT" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  List on marketplace after minting
                </label>
              </div>
            </div>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-secondary"
              >
                Back
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="btn-primary"
              >
                Submit for Verification
              </motion.button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="text-center py-8 animate-fade-in">
            <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
              <Check className="h-8 w-8 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Verification Request Submitted!</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
              Your document has been submitted for verification. This process typically takes 24-48 hours to complete.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="btn-secondary"
              >
                View Status in Dashboard
              </button>
              <button
                onClick={() => {
                  setStep(1);
                  setFile(null);
                  setFormData({
                    title: '',
                    location: '',
                    size: '',
                    description: '',
                    price: '',
                    mintNFT: true,
                    listNFT: true
                  });
                }}
                className="btn-primary"
              >
                Verify Another Property
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-10">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/3">
          <div className="sticky top-24">
            <div className="flex items-center mb-6">
              <Shield className="h-8 w-8 text-blue-500 mr-2" />
              <h1 className="text-3xl font-bold">Anthos Verification</h1>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Anthos is our secure verification system that validates your land ownership documents and 
              creates blockchain-backed certificates. Once verified, you can mint your land as an NFT 
              and optionally list it on our marketplace.
            </p>
            
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-semibold mb-4">Verification Process</h3>
              <div className="space-y-4">
                {[
                  { step: 1, title: "Upload documents", description: "Upload legally valid land ownership documents" },
                  { step: 2, title: "Submit details", description: "Provide additional information about your property" },
                  { step: 3, title: "Verification", description: "Our experts verify the authenticity of your documents" },
                  { step: 4, title: "Mint NFT", description: "Convert your verified land into a blockchain NFT" }
                ].map((item) => (
                  <div key={item.step} className="flex items-start">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      step > item.step ? 'bg-green-100 dark:bg-green-900/30 text-green-500' : 
                      step === item.step ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-500' : 
                      'bg-gray-100 dark:bg-gray-700 text-gray-500'
                    }`}>
                      {step > item.step ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <span>{item.step}</span>
                      )}
                    </div>
                    <div className="ml-3">
                      <h4 className="font-medium">{item.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {pendingDocuments.length > 0 && (
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <div className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-1">Pending Verification</h4>
                    <p className="text-sm text-yellow-700 dark:text-yellow-200 mb-2">
                      You have {pendingDocuments.length} document{pendingDocuments.length > 1 ? 's' : ''} awaiting verification
                    </p>
                    <button
                      onClick={() => navigate('/dashboard')}
                      className="text-sm font-medium text-yellow-800 dark:text-yellow-300 underline hover:text-yellow-900 dark:hover:text-yellow-200"
                    >
                      View in Dashboard
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:w-2/3">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
            {!isConnected ? (
              <div className="text-center py-10">
                <Shield className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
                  To verify your land documents and mint NFTs, you need to connect your wallet first.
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
            ) : (
              <form onSubmit={handleSubmit}>
                {renderStepContent()}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Anthos;