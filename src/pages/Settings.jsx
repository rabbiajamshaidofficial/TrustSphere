import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useBeneficiaries } from '../context/BeneficiaryContext';
import { 
  User, Bell, Shield, Database, 
  Moon, Sun, Trash2, Save, Globe 
} from 'lucide-react';

const Settings = () => {
  const { darkMode, toggleDarkMode, resetAppData } = useBeneficiaries();
  const [notifications, setNotifications] = useState(true);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto space-y-6 md:space-y-10 pb-24 px-4 md:px-0"
    >
      <header className="pt-4">
        <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
          Settings
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm md:text-base">
          Manage your TrustSphere preferences and system data.
        </p>
      </header>

      <div className="grid gap-6">
        {/* Profile Section */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl">
              <User size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Organization Profile</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1">Organization Name</label>
              <input 
                type="text" 
                defaultValue="TrustSphere" 
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 dark:text-white rounded-2xl border-none focus:ring-2 focus:ring-blue-500/20 transition-all" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1">Admin Email</label>
              <input 
                type="email" 
                defaultValue="admin@trustsphere.org" 
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 dark:text-white rounded-2xl border-none focus:ring-2 focus:ring-blue-500/20 transition-all" 
              />
            </div>
          </div>
        </motion.div>

        {/* Preferences Section */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <div className="p-3 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-2xl">
              <Globe size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">System Preferences</h2>
          </div>
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center justify-between p-4 md:p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'}`}>
                  {darkMode ? <Moon size={18} /> : <Sun size={18} />}
                </div>
                <span className="font-bold text-sm md:text-base text-slate-900 dark:text-slate-200">Dark Appearance</span>
              </div>
              <button 
                onClick={toggleDarkMode}
                className={`w-12 h-7 rounded-full transition-colors relative ${darkMode ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all shadow-sm ${darkMode ? 'left-6' : 'left-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 md:p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-200 dark:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400">
                  <Bell size={18} />
                </div>
                <span className="font-bold text-sm md:text-base text-slate-900 dark:text-slate-200">Email Notifications</span>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-7 rounded-full transition-colors relative ${notifications ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all shadow-sm ${notifications ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div variants={itemVariants} className="bg-rose-50/50 dark:bg-rose-950/10 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-rose-100 dark:border-rose-900/30">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-2xl">
              <Database size={24} />
            </div>
            <h2 className="text-xl font-bold text-rose-900 dark:text-rose-400">Data Management</h2>
          </div>
          <p className="text-rose-700/70 dark:text-rose-400/60 text-sm mb-6 leading-relaxed">
            Clearing stored data will permanently remove all beneficiaries, donations, and events from your local storage. This action is irreversible.
          </p>
          <button 
            onClick={resetAppData}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-4 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-all shadow-lg shadow-rose-200 dark:shadow-none active:scale-95"
          >
            <Trash2 size={18} /> Clear Stored Data
          </button>
        </motion.div>
      </div>

      <div className="flex flex-col md:flex-row justify-end pt-6 gap-4">
        <button className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-5 bg-slate-950 dark:bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-600 dark:hover:bg-blue-500 transition-all shadow-xl shadow-slate-200 dark:shadow-none active:scale-95">
          <Save size={20} /> 
          <span>Save All Changes</span>
        </button>
      </div>
    </motion.div>
  );
};

export default Settings;