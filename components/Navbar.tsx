import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center ${
        scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <Link to="/" className="flex items-center gap-2 group cursor-pointer">
        <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center relative overflow-hidden">
             <span className="font-script text-xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">M</span>
        </div>
        <span className="font-bold tracking-tight hidden sm:block">MatchMakers</span>
      </Link>

      <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-medium text-gray-300">
        <Link 
          to="/work" 
          className={`hover:text-white transition-colors ${isActive('/work') ? 'text-white font-bold' : ''}`}
        >
          Our Work
        </Link>
        <Link 
          to="/company" 
          className={`hover:text-white transition-colors ${isActive('/company') ? 'text-white font-bold' : ''}`}
        >
          Company
        </Link>
        <Link 
          to="/services" 
          className={`hover:text-white transition-colors ${isActive('/services') ? 'text-white font-bold' : ''}`}
        >
          Services
        </Link>
      </div>

      <button className="flex items-center gap-2 bg-white/10 hover:bg-white hover:text-black transition-all rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide backdrop-blur-sm border border-white/20">
        <span>Get in Touch</span>
        <ArrowRight size={14} />
      </button>
    </nav>
  );
};

export default Navbar;