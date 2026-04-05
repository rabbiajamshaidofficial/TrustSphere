import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBeneficiaries } from '../context/BeneficiaryContext';
import { Calendar, MapPin, Plus, Trash2, Edit2, X, Info, CalendarX } from 'lucide-react';

const Events = () => {
  const { events, addEvent, updateEvent, deleteEvent, darkMode } = useBeneficiaries();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ title: '', date: '', location: '', description: '' });

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingId(item.id);
      setFormData(item);
    } else {
      setEditingId(null);
      setFormData({ title: '', date: '', location: '', description: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    editingId ? updateEvent(editingId, formData) : addEvent(formData);
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 md:space-y-10 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-full text-xs font-bold uppercase tracking-widest">
            <Calendar size={14} /> Trust Events
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">
            Event Management
          </h1>
        </div>
        <button 
          onClick={() => handleOpenModal()} 
          className="flex items-center justify-center gap-2 px-6 py-4 md:py-3 bg-blue-600 dark:bg-blue-600 text-white rounded-2xl font-bold hover:bg-slate-900 dark:hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
        >
          <Plus size={20} /> 
          <span>Create Event</span>
        </button>
      </header>

      {/* Events Display */}
      {events.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <AnimatePresence mode='popLayout'>
            {events.map((event) => (
              <motion.div 
                key={event.id} 
                layout 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] hover:shadow-xl transition-all group flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-500 transition-colors text-slate-600 dark:text-slate-400">
                    <Calendar size={24} />
                  </div>
                  <div className="flex gap-1">
                    <button 
                      onClick={() => handleOpenModal(event)} 
                      className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteEvent(event.id)} 
                      className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white line-clamp-1">{event.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 line-clamp-3">
                    {event.description}
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                    <Calendar size={16} className="text-blue-600 dark:text-blue-400" /> 
                    {event.date}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                    <MapPin size={16} className="text-blue-600 dark:text-blue-400" /> 
                    {event.location}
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
          className="flex flex-col items-center justify-center py-20 md:py-32 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] md:rounded-[3rem] text-center px-6"
        >
          <div className="w-20 h-20 bg-amber-50 dark:bg-amber-900/20 rounded-full flex items-center justify-center text-amber-500 mb-6">
            <CalendarX size={40} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">No upcoming events</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto">
            Your event calendar is currently empty. Schedule a new event to get started.
          </p>
          <button 
            onClick={() => handleOpenModal()}
            className="mt-8 flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-blue-500/30 transition-all active:scale-95"
          >
            <Plus size={20} /> Schedule First Event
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
            className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 md:p-10 w-full max-w-lg relative z-10 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {editingId ? 'Edit Event' : 'New Event'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2 tracking-widest">Event Title</label>
                <input 
                  required 
                  placeholder="e.g. Annual Charity Gala" 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})} 
                  className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 dark:text-white transition-all" 
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-2 tracking-widest">Date</label>
                  <input 
                    type="date" 
                    required 
                    value={formData.date} 
                    onChange={e => setFormData({...formData, date: e.target.value})} 
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 dark:text-white transition-all" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-2 tracking-widest">Location</label>
                  <input 
                    required 
                    placeholder="City or Venue" 
                    value={formData.location} 
                    onChange={e => setFormData({...formData, location: e.target.value})} 
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 dark:text-white transition-all" 
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2 tracking-widest">Description</label>
                <textarea 
                  required 
                  placeholder="What is this event about?" 
                  rows="3" 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                  className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 dark:text-white resize-none transition-all" 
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
                  className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 dark:hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
                >
                  {editingId ? 'Update Event' : 'Schedule Event'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Events;