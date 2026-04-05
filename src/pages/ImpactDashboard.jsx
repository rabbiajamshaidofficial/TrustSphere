import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, Activity, ShieldCheck, 
  PieChart, Users, Globe, ArrowLeft, MoveRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ImpactDashboard = () => {
  useEffect(() => {
    console.log("Impact Dashboard Component Mounted Successfully");
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] dark:bg-slate-950 text-slate-900 selection:bg-blue-100 overflow-x-hidden z-50">
      
      {/* --- Abstract Background Decor --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[80vw] md:w-[40vw] h-[80vw] md:h-[40vw] bg-blue-200/30 dark:bg-blue-900/10 blur-[80px] md:blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[60vw] md:w-[30vw] h-[60vw] md:h-[30vw] bg-emerald-200/20 dark:bg-emerald-900/10 blur-[80px] md:blur-[120px] rounded-full" />
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="relative z-20 px-6 md:px-8 py-6 md:py-8 flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" className="group flex items-center gap-2 text-xs md:text-sm font-bold tracking-tighter text-slate-900 dark:text-white">
          <div className="w-8 h-8 bg-slate-900 dark:bg-blue-600 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
            <ArrowLeft size={14} />
          </div>
          <span className="hidden sm:inline">Back to Home</span>
        </Link>
        <div className="flex items-center gap-4 md:gap-6">
          <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Live Update: March 2026</span>
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 pt-8 md:pt-12 pb-24">
        
        {/* --- HEADER SECTION --- */}
        <header className="mb-12 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 mb-6"
          >
            <Activity size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Real-Time Integrity Audit</span>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-end">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-7xl font-black tracking-tight leading-[1] md:leading-[0.9] text-slate-900 dark:text-white"
            >
              The Architecture <br className="hidden md:block" /> of <span className="text-blue-600">Trust.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-base md:text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-md pb-2"
            >
              We believe transparency isn't a feature—it's a fundamental right. Explore the raw data behind every life changed.
            </motion.p>
          </div>
        </header>

        {/* --- BENTO GRID DASHBOARD --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-12 auto-rows-auto md:auto-rows-[180px] gap-6"
        >
          
          {/* Main Stats Card */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-8 md:row-span-2 bg-white dark:bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800 p-8 md:p-10 shadow-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:rotate-12 transition-transform duration-700 hidden lg:block">
              <PieChart size={280} />
            </div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-4">Capital Flow</h3>
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-2">$4,280,550.00</h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium">Total funds successfully deployed in Q1 2026.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 mt-8 border-t border-slate-100 dark:border-slate-800 pt-8">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 mb-1 tracking-widest">REACH</p>
                  <p className="text-xl font-bold dark:text-white">12 Countries</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 mb-1 tracking-widest">EFFICIENCY</p>
                  <p className="text-xl font-bold dark:text-white">98.2%</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 mb-1 tracking-widest">PARTNERS</p>
                  <p className="text-xl font-bold dark:text-white">142 NGOs</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Dark Highlight Card */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-4 md:row-span-2 bg-slate-900 dark:bg-blue-600 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 text-white flex flex-col justify-between relative overflow-hidden group min-h-[300px] md:min-h-0"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <ShieldCheck size={24} className="text-blue-400 dark:text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">Zero-Leakage Protocol</h3>
              <p className="text-slate-400 dark:text-blue-100 text-sm leading-relaxed">
                Our proprietary tracking ensures every cent is verified via cryptographic proof before field release.
              </p>
            </div>
            <button className="relative z-10 mt-8 flex items-center gap-3 text-xs font-bold tracking-widest uppercase text-blue-400 dark:text-white group">
              Audit Logs <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.div>

          {/* Impact Stats */}
          <motion.div variants={itemVariants} className="md:col-span-4 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200/60 dark:border-slate-800 p-8 flex items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0"><Users size={22} /></div>
            <div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">84k+</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lives Impacted</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-4 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200/60 dark:border-slate-800 p-8 flex items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0"><Globe size={22} /></div>
            <div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">Global</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scalability</p>
            </div>
          </motion.div>

        </motion.div>

        <footer className="mt-16 md:mt-20 pt-16 md:pt-20 border-t border-slate-200 dark:border-slate-800 text-center">
          <h4 className="text-[10px] md:text-sm font-black uppercase tracking-[0.4em] text-slate-400 mb-8">Ready to make a difference?</h4>
          <Link to="/" className="inline-flex items-center justify-center gap-4 px-8 md:px-12 py-4 md:py-5 bg-slate-900 dark:bg-blue-600 text-white rounded-full font-bold hover:bg-blue-600 dark:hover:bg-blue-500 transition-all shadow-xl active:scale-95 w-full sm:w-auto">
            Initiate Contribution <MoveRight size={18} />
          </Link>
        </footer>

      </main>
    </div>
  );
};

export default ImpactDashboard;