import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBeneficiaries } from '../context/BeneficiaryContext';
import { 
  MapPin, 
  Calendar, 
  ShieldCheck,
  Building2,
  Plus,
  Trash2,
  Edit2,
  X,
  SearchX
} from 'lucide-react';

const Beneficiaries = () => {
  const { beneficiaries, addBeneficiary, updateBeneficiary, deleteBeneficiary } = useBeneficiaries();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', location: '', category: '', impact: '', status: 'Verified' });

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingId(item.id);
      setFormData(item);
    } else {
      setEditingId(null);
      setFormData({ name: '', location: '', category: '', impact: '', status: 'Verified' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateBeneficiary(editingId, formData);
    } else {
      addBeneficiary(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 md:space-y-10 pb-20 px-4 md:px-0">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold uppercase tracking-widest">
            <ShieldCheck size={14} /> Global Partners
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">
            Beneficiaries
          </h1>
        </div>

        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center gap-2 px-6 py-4 md:py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
        >
          <Plus size={20} /> 
          <span>Add Beneficiary</span>
        </button>
      </header>

      {/* Grid Section */}
      {beneficiaries.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <AnimatePresence mode='popLayout'>
            {beneficiaries.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-[2rem] hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-6 md:mb-8">
                  <div className="h-14 w-14 md:h-16 md:w-16 bg-slate-950 dark:bg-blue-600 rounded-2xl flex items-center justify-center text-white">
                    <Building2 size={28} className="md:w-8 md:h-8" />
                  </div>
                  <div className="flex gap-1 md:gap-2">
                    <button 
                      onClick={() => handleOpenModal(item)} 
                      className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/40 rounded-xl transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteBeneficiary(item.id)} 
                      className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/40 rounded-xl transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2">{item.name}</h3>
                
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
                  <span className="flex items-center gap-1.5 font-medium">
                    <MapPin size={14} className="text-blue-500" /> {item.location}
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar size={14} className="text-blue-500" /> {item.category}
                  </span>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] md:text-xs uppercase font-bold text-slate-400 tracking-wider mb-0.5">Impact Performance</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-200">{item.impact}</p>
                  </div>
                  <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase rounded-full tracking-tighter">
                    {item.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 md:py-32 bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] md:rounded-[3rem] text-center px-6"
        >
          <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-300 dark:text-slate-600 mb-6">
            <Building2 size={40} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">No beneficiaries found</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto">
            You haven't added any partners or beneficiaries yet. Start by adding your first organization.
          </p>
          <button 
            onClick={() => handleOpenModal()}
            className="mt-8 flex items-center gap-2 px-8 py-4 bg-slate-950 dark:bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl active:scale-95"
          >
            <Plus size={20} /> Add First Beneficiary
          </button>
        </motion.div>
      )}

      {/* Responsive Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" 
            onClick={() => setIsModalOpen(false)} 
          />
          <motion.div 
            initial={{ scale: 0.9, y: 20, opacity: 0 }} 
            animate={{ scale: 1, y: 0, opacity: 1 }}
            className="bg-white dark:bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 w-full max-w-lg relative z-10 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                {editingId ? 'Edit Partner' : 'New Partner'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="p-2 text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 ml-1 tracking-widest">Partner Name</label>
                <input 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  placeholder="Organization Name"
                  className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all" 
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 ml-1 tracking-widest">Location</label>
                  <input 
                    required 
                    value={formData.location} 
                    onChange={(e) => setFormData({...formData, location: e.target.value})} 
                    placeholder="City, Country"
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 ml-1 tracking-widest">Category</label>
                  <input 
                    required 
                    value={formData.category} 
                    onChange={(e) => setFormData({...formData, category: e.target.value})} 
                    placeholder="e.g. Education"
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all" 
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 ml-1 tracking-widest">Impact Detail</label>
                <input 
                  required 
                  value={formData.impact} 
                  onChange={(e) => setFormData({...formData, impact: e.target.value})} 
                  placeholder="e.g. 500+ Students helped"
                  className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all" 
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
                >
                  {editingId ? 'Save Changes' : 'Create Partner'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Beneficiaries;