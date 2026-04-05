import React from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, Globe, Shield, 
  Zap, ArrowUpRight, Command, 
  Fingerprint, Award, Layers
} from 'lucide-react';

const FeatureRow = ({ icon: Icon, title, description, tag, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    className="group relative grid grid-cols-1 md:grid-cols-12 py-20 border-b border-slate-200/60 items-center gap-8"
  >
    {/* Index & Icon Layer */}
    <div className="md:col-span-3 flex items-center gap-8">
      <span className="text-xs font-black text-slate-300 tabular-nums tracking-[0.3em]">
        {index + 1} / 03
      </span>
      <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200/50 flex items-center justify-center text-slate-900 shadow-sm group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-500 group-hover:-rotate-6">
        <Icon size={24} strokeWidth={1.5} />
      </div>
    </div>

    {/* Content Layer */}
    <div className="md:col-span-6 space-y-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50/50 border border-blue-100/50 rounded-full">
        <div className="w-1 h-1 rounded-full bg-blue-600 animate-pulse" />
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-700">
          {tag}
        </span>
      </div>
      <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-none">
        {title}
      </h3>
      <p className="text-slate-500 font-medium leading-relaxed max-w-md text-base">
        {description}
      </p>
    </div>

    {/* Dynamic Interaction */}
    <div className="md:col-span-3 flex md:justify-end">
      <motion.button 
        whileHover={{ scale: 1.05, x: 5 }}
        className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-blue-600 transition-colors"
      >
        Expand Protocol <ArrowUpRight size={16} />
      </motion.button>
    </div>
  </motion.div>
);

const FeatureGrid = () => {
  const features = [
    {
      icon: Layers,
      tag: "Stateless Ledger",
      title: "Immutable \nLogistics.",
      description: "A proprietary MERN architecture where every record is hashed and verified, creating a transparent paper trail for every contribution."
    },
    {
      icon: Shield,
      tag: "Verification",
      title: "Hardened \nTrust.",
      description: "Direct-to-need distribution paths that bypass administrative bottlenecks, ensuring 98.2% of all capital reaches its destination."
    },
    {
      icon: Globe,
      tag: "Global Sync",
      title: "Distributed \nImpact.",
      description: "A borderless framework that synchronizes real-time audit data across 142 regions, providing a unified view of global health."
    }
  ];

  return (
    <section id="impact-stats" className="relative z-10 py-32 bg-[#f8fafc] overflow-hidden selection:bg-blue-200 selection:text-blue-900">
      
      {/* Background Decorative Elements (Hero Style) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e2e8f0_0.8px,transparent_1px)] bg-[length:32px_32px] opacity-30" />
        <div className="absolute top-1/4 right-[-10%] w-[40vw] h-[40vw] bg-blue-400/5 blur-[120px] rounded-full mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-8 relative">
        
        {/* Header Section (Hero Alignment) */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-slate-200/60 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 shadow-sm backdrop-blur-md">
              <Zap size={12} className="text-blue-600" />
              Technical Framework
            </div>
            <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-[-0.05em] leading-[0.85] uppercase">
              Impact <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent italic">
                Redefined.
              </span>
            </h2>
          </div>
          <div className="max-w-xs pb-4">
            <p className="text-sm text-slate-500 font-bold uppercase tracking-widest leading-relaxed border-l-2 border-blue-600 pl-6">
              Designed to eliminate doubt through radical architectural transparency.
            </p>
          </div>
        </div>

        {/* The List Layout */}
        <div className="border-t border-slate-200/60">
          {features.map((feature, index) => (
            <FeatureRow key={index} index={index} {...feature} />
          ))}
        </div>

        {/* Bento Hybrid Section (Porcelain Theme) */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-12 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-7 bg-white rounded-[3.5rem] p-16 border border-slate-200/60 shadow-[0_2px_40px_-12px_rgba(0,0,0,0.05)] relative overflow-hidden group"
          >
            <div className="relative z-10 h-full flex flex-col justify-between">
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">
                The Matching <br />Mechanism.
              </h3>
              <div className="mt-20 flex items-baseline gap-4">
                <span className="text-8xl font-black text-blue-600 tracking-tighter">2.4x</span>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 italic">Impact Multiplier</span>
              </div>
            </div>
            <Command size={300} className="absolute -bottom-20 -right-20 text-slate-50 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-1000" />
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-5 bg-slate-900 rounded-[3.5rem] p-16 relative overflow-hidden group flex flex-col justify-between shadow-2xl"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-8">
                <Fingerprint size={24} />
              </div>
              <h3 className="text-3xl font-bold text-white tracking-tighter uppercase leading-none">
                Initiate <br />Impact.
              </h3>
              <p className="mt-6 text-slate-400 font-medium text-sm leading-relaxed">
                Join the premium tier and gain direct oversight of critical high-priority relief cases.
              </p>
            </div>
            <button className="relative z-10 mt-12 w-full py-5 bg-white text-slate-900 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-blue-600 hover:text-white transition-all duration-500">
              Join Tier
            </button>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default FeatureGrid;