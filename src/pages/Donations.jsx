import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useBeneficiaries } from '../context/BeneficiaryContext';
import { Plus, Edit2, Trash2, Search, DollarSign, X, Calendar, User, Info } from 'lucide-react';

const Donations = () => {
  const { donations, addDonation, updateDonation, deleteDonation } = useBeneficiaries();

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDonation, setEditingDonation] = useState(null);

  const [formData, setFormData] = useState({
    donorName: '',
    amount: '',
    purpose: '',
    date: '',
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openModal = (donation = null) => {
    if (donation) {
      setEditingDonation(donation);
      setFormData({
        donorName: donation.donorName,
        amount: donation.amount,
        purpose: donation.purpose,
        date: donation.date,
      });
    } else {
      setEditingDonation(null);
      setFormData({ donorName: '', amount: '', purpose: '', date: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingDonation(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingDonation) {
      updateDonation(editingDonation.id, {
        ...formData,
        amount: parseFloat(formData.amount)
      });
    } else {
      addDonation({
        ...formData,
        amount: parseFloat(formData.amount)
      });
    }
    closeModal();
  };

  const handleDelete = (id) => {
    deleteDonation(id);
  };

  const filteredDonations = donations.filter(d =>
    d.donorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.purpose.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalDonations = donations.reduce((sum, d) => sum + Number(d.amount || 0), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-6 md:space-y-8 pb-12 px-4 md:px-0"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="w-full lg:w-auto">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Donation Management</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Track and manage all contributions transparently</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
          <div className="bg-white dark:bg-slate-900 px-5 py-3 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex-1 lg:flex-none">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Total Raised</p>
            <p className="text-2xl font-bold text-emerald-600">${totalDonations.toLocaleString()}</p>
          </div>

          <button
            onClick={() => openModal()}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 sm:py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-95"
          >
            <Plus size={20} />
            <span>Add New Donation</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          type="text"
          placeholder="Search donor or purpose..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dark:text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm"
        />
      </div>

      {/* Desktop Table - Hidden on Mobile */}
      <div className="hidden md:block bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
            <tr>
              <th className="px-8 py-5 text-left font-semibold text-slate-500 dark:text-slate-400 uppercase text-xs tracking-wider">Date</th>
              <th className="px-8 py-5 text-left font-semibold text-slate-500 dark:text-slate-400 uppercase text-xs tracking-wider">Donor Name</th>
              <th className="px-8 py-5 text-left font-semibold text-slate-500 dark:text-slate-400 uppercase text-xs tracking-wider">Purpose</th>
              <th className="px-8 py-5 text-right font-semibold text-slate-500 dark:text-slate-400 uppercase text-xs tracking-wider">Amount</th>
              <th className="px-8 py-5 text-center font-semibold text-slate-500 dark:text-slate-400 uppercase text-xs tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredDonations.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-medium">
                  No records matching your search.
                </td>
              </tr>
            ) : (
              filteredDonations.map((donation) => (
                <tr key={donation.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                  <td className="px-8 py-5 text-slate-600 dark:text-slate-400 text-sm">{donation.date}</td>
                  <td className="px-8 py-5 font-bold text-slate-900 dark:text-white">{donation.donorName}</td>
                  <td className="px-8 py-5 text-slate-600 dark:text-slate-400 text-sm max-w-[200px] truncate">{donation.purpose}</td>
                  <td className="px-8 py-5 text-right font-bold text-emerald-600">
                    ${Number(donation.amount).toLocaleString()}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 justify-center">
                      <button
                        onClick={() => openModal(donation)}
                        className="p-2.5 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl transition-all"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(donation.id)}
                        className="p-2.5 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List - Hidden on Desktop */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {filteredDonations.length === 0 ? (
          <div className="text-center py-10 text-slate-400">No donations found</div>
        ) : (
          filteredDonations.map((donation) => (
            <div key={donation.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{donation.date}</p>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">{donation.donorName}</h3>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-emerald-600">${Number(donation.amount).toLocaleString()}</p>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                <p className="text-xs text-slate-500 dark:text-slate-400 italic">"{donation.purpose}"</p>
              </div>
              <div className="flex gap-2 pt-2 border-t border-slate-50 dark:border-slate-800">
                <button
                  onClick={() => openModal(donation)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl font-bold text-sm"
                >
                  <Edit2 size={16} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(donation.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl font-bold text-sm"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 md:p-10 w-full max-w-xl shadow-2xl relative"
          >
            <button 
              onClick={closeModal}
              className="absolute right-6 top-6 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl md:text-3xl font-black mb-8 text-slate-900 dark:text-white tracking-tight">
              {editingDonation ? 'Edit Donation' : 'New Contribution'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2 tracking-widest">Donor Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    name="donorName"
                    value={formData.donorName}
                    onChange={handleInputChange}
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="e.g. John Doe"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-2 tracking-widest">Amount (USD)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500" size={18} />
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all font-bold"
                      placeholder="0.00"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-2 tracking-widest">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2 tracking-widest">Purpose</label>
                <div className="relative">
                  <Info className="absolute left-4 top-4 text-slate-400" size={18} />
                  <textarea
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 resize-none transition-all"
                    placeholder="Briefly describe the cause..."
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-2xl font-bold text-slate-600 dark:text-slate-400 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-xl shadow-blue-500/20 transition-all active:scale-95"
                >
                  {editingDonation ? 'Save Changes' : 'Process Donation'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default Donations;