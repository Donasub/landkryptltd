import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Anthos from './pages/Anthos';
import Marketplace from './pages/Marketplace';
import Dao from './pages/Dao';
import Dashboard from './pages/Dashboard';
import Blog from './pages/Blog';

// Context
import { WalletProvider } from './context/WalletContext';

function App() {
  return (
    <WalletProvider>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="anthos" element={<Anthos />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="dao" element={<Dao />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<Blog />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </WalletProvider>
  );
}

export default App;