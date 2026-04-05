import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBeneficiaries } from '../context/BeneficiaryContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { darkMode } = useBeneficiaries();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navRevealVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 } 
    }
  };

  return (
    <motion.nav 
      variants={navRevealVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 py-4 ${scrolled ? 'mt-2' : 'mt-0'}`}
    >
      <div 
        className={`mx-auto max-w-7xl transition-all duration-500 rounded-2xl border ${
          scrolled 
            ? 'bg-white/10 dark:bg-slate-900/80 border-white/20 dark:border-slate-700 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)] p-3 px-6' 
            : 'bg-transparent border-transparent p-4'
        } flex items-center justify-between`}
        style={{ 
          backdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none'
        }}
      >
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-blue-400/20 blur-xl rounded-full" 
            />
            <Globe className="h-9 w-9 text-blue-600 relative z-10 group-hover:rotate-12 transition-transform duration-500" />
          </div>
          <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Trust<span className="text-blue-600 italic">Sphere</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest">
          {['Impact', 'Mission', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Dashboard Button */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link 
            to="/dashboard" 
            className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-slate-900 dark:bg-slate-800 px-7 py-3 text-sm font-bold text-white shadow-[0_10px_20px_-5px_rgba(15,23,42,0.3)] transition-all hover:shadow-[0_15px_30px_-5px_rgba(37,99,235,0.4)] hover:pr-10"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="relative z-10 transition-transform duration-300 group-hover:-translate-x-1">
              Dashboard
            </span>
            <LayoutDashboard 
              size={16} 
              className="absolute right-4 translate-x-8 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" 
            />
          </Link>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;