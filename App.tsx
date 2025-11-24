import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import CompanyPage from './pages/CompanyPage';
import ServicesPage from './pages/ServicesPage';

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="w-full min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden selection:bg-pink-500 selection:text-white flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/company" element={<CompanyPage />} />
            <Route path="/services" element={<ServicesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;