import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Heart, Users, Calendar, 
  Search, Settings, LogOut, Globe 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useBeneficiaries } from '../context/BeneficiaryContext';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { darkMode } = useBeneficiaries();

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/dashboard' },
    { icon: <Heart size={20} />, label: 'My Donations', path: '/donations' },
    { icon: <Users size={20} />, label: 'Beneficiaries', path: '/beneficiaries' },
    { icon: <Calendar size={20} />, label: 'Events', path: '/events' },
    { icon: <Search size={20} />, label: 'Search & Filter', path: '/search' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 
      flex flex-col h-screen overflow-hidden shadow-xl transition-transform duration-300 ease-in-out
      lg:relative lg:translate-x-0 
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      
      {/* Logo Header */}
      <div className="p-8 border-b border-slate-100 dark:border-slate-700 flex items-center gap-3">
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full" />
          <Globe className="h-9 w-9 text-blue-600 relative z-10" />
        </div>
        <div>
          <span className="font-black tracking-tighter text-2xl text-slate-900 dark:text-white">
            Trust<span className="text-blue-600 italic">Sphere</span>
          </span>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 -mt-1 uppercase tracking-widest font-bold">Admin Portal</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6 py-8 space-y-1.5 overflow-y-auto custom-scrollbar">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            onClick={() => setIsOpen(false)} // Close sidebar on mobile after clicking
            className={({ isActive }) => `
              flex items-center gap-3.5 px-5 py-3.5 rounded-2xl font-medium transition-all duration-200
              ${isActive 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}
            `}
          >
            {({ isActive }) => (
              <>
                <span className={isActive ? "text-white" : "text-inherit"}>{item.icon}</span>
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Sign Out Button */}
      <div className="p-6 border-t border-slate-100 dark:border-slate-700 mt-auto bg-white dark:bg-slate-900">
        <motion.button 
          whileHover={{ 
            backgroundColor: darkMode ? '#450a0a' : '#fef2f2', 
            color: darkMode ? '#ffffff' : '#dc2626' 
          }}
          whileTap={{ scale: 0.98 }}
          className="flex w-full items-center justify-center gap-3 py-4 text-slate-500 dark:text-slate-400 rounded-2xl transition-all font-bold border border-transparent hover:border-red-100 dark:hover:border-red-900"
        >
          <LogOut size={20} />
          Sign Out
        </motion.button>
      </div>
    </aside>
  );
};

export default Sidebar;