import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBeneficiaries } from '../context/BeneficiaryContext';
import { 
  Search, Filter, DollarSign, Users, 
  Calendar, ArrowRight 
} from 'lucide-react';

const SearchFilter = () => {
  const { donations, beneficiaries, events } = useBeneficiaries();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all'); 

  // Search Logic across all required categories
  const filteredDonations = donations.filter(d => 
    d.donorName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.purpose.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredBeneficiaries = beneficiaries.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalResults = 
    (activeTab === 'all' || activeTab === 'donations' ? filteredDonations.length : 0) +
    (activeTab === 'all' || activeTab === 'beneficiaries' ? filteredBeneficiaries.length : 0) +
    (activeTab === 'all' || activeTab === 'events' ? filteredEvents.length : 0);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="max-w-6xl mx-auto space-y-6 md:space-y-8 pb-20 px-4 md:px-0"
    >
      <header className="space-y-2 md:space-y-4 pt-4">
        <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
          Global Search
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base">
          Find anything across your trust organization records.
        </p>
      </header>

      {/* Unified Search Input */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-5 md:pl-6 flex items-center pointer-events-none">
          <Search className="text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
        </div>
        <input
          type="text"
          placeholder="Search records..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 md:pl-16 pr-6 py-4 md:py-6 bg-white dark:bg-slate-900 border-none rounded-2xl md:rounded-[2rem] shadow-xl shadow-slate-200/50 dark:shadow-none text-base md:text-lg focus:ring-4 focus:ring-blue-500/10 transition-all outline-none dark:text-white"
        />
      </div>

      {/* Filter Tabs - Horizontal Scroll on Mobile */}
      <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 md:gap-3 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
        <TabButton active={activeTab === 'all'} onClick={() => setActiveTab('all')} label="All" count={totalResults} />
        <TabButton active={activeTab === 'donations'} onClick={() => setActiveTab('donations')} label="Donations" count={filteredDonations.length} />
        <TabButton active={activeTab === 'beneficiaries'} onClick={() => setActiveTab('beneficiaries')} label="Partners" count={filteredBeneficiaries.length} />
        <TabButton active={activeTab === 'events'} onClick={() => setActiveTab('events')} label="Events" count={filteredEvents.length} />
      </div>

      <div className="space-y-4 md:space-y-6">
        <AnimatePresence mode="popLayout">
          {(activeTab === 'all' || activeTab === 'donations') && filteredDonations.map(item => (
            <ResultCard key={`don-${item.id}`} type="Donation" title={item.donorName} subtitle={item.purpose} info={`$${item.amount}`} Icon={DollarSign} color="text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20" />
          ))}
          
          {(activeTab === 'all' || activeTab === 'beneficiaries') && filteredBeneficiaries.map(item => (
            <ResultCard key={`ben-${item.id}`} type="Beneficiary" title={item.name} subtitle={item.category} info={item.location} Icon={Users} color="text-blue-600 bg-blue-50 dark:bg-blue-900/20" />
          ))}

          {(activeTab === 'all' || activeTab === 'events') && filteredEvents.map(item => (
            <ResultCard key={`eve-${item.id}`} type="Event" title={item.title} subtitle={item.location} info={item.date} Icon={Calendar} color="text-amber-600 bg-amber-50 dark:bg-amber-900/20" />
          ))}
        </AnimatePresence>

        {totalResults === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16 md:py-20 bg-white dark:bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-800 px-6">
            <Search className="mx-auto text-slate-300 dark:text-slate-700 mb-4" size={48} />
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              No records matching "{searchTerm}"
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

const TabButton = ({ active, onClick, label, count }) => (
  <button
    onClick={onClick}
    className={`px-5 py-2.5 md:px-6 md:py-3 rounded-xl md:rounded-2xl font-bold transition-all flex items-center gap-2 whitespace-nowrap text-sm md:text-base ${
      active 
        ? 'bg-slate-900 dark:bg-blue-600 text-white shadow-lg' 
        : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
    }`}
  >
    {label}
    <span className={`text-[10px] md:text-xs px-2 py-0.5 rounded-lg ${active ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-700'}`}>
      {count}
    </span>
  </button>
);

const ResultCard = ({ type, title, subtitle, info, Icon, color }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    className="flex flex-col sm:flex-row sm:items-center justify-between p-5 md:p-6 bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all group gap-4"
  >
    <div className="flex items-center gap-4 md:gap-5">
      <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl shrink-0 ${color}`}>
        <Icon size={20} className="md:w-6 md:h-6" />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {type}
          </span>
        </div>
        <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white truncate">{title}</h3>
        <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm truncate">{subtitle}</p>
      </div>
    </div>
    
    <div className="flex items-center justify-between sm:justify-end gap-4 md:gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-50 dark:border-slate-800">
      <div className="text-left sm:text-right">
        <p className="text-sm md:text-lg font-black text-slate-900 dark:text-slate-200">{info}</p>
      </div>
      <div className="p-2.5 md:p-3 bg-slate-50 dark:bg-slate-800 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all cursor-pointer">
        <ArrowRight size={18} />
      </div>
    </div>
  </motion.div>
);

export default SearchFilter;