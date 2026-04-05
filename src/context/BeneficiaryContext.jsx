import React, { createContext, useContext, useState, useEffect } from 'react';

const BeneficiaryContext = createContext();

export const BeneficiaryProvider = ({ children }) => {
  // Theme state with localStorage
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('trustsphere_dark_mode');
    return saved !== null ? JSON.parse(saved) : false;
  });

  // Data states
  const [beneficiaries, setBeneficiaries] = useState(() => {
    const saved = localStorage.getItem('global_beneficiaries');
    return saved ? JSON.parse(saved) : [];
  });

  const [donations, setDonations] = useState(() => {
    const saved = localStorage.getItem('global_donations');
    return saved ? JSON.parse(saved) : [];
  });

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('global_events');
    return saved ? JSON.parse(saved) : [];
  });

  // === RELIABLE DARK MODE SYNC ===
  useEffect(() => {
    localStorage.setItem('trustsphere_dark_mode', JSON.stringify(darkMode));

    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#020617';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f8fafc';
    }
  }, [darkMode]);

  // Persistence for data
  useEffect(() => {
    localStorage.setItem('global_beneficiaries', JSON.stringify(beneficiaries));
  }, [beneficiaries]);

  useEffect(() => {
    localStorage.setItem('global_donations', JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem('global_events', JSON.stringify(events));
  }, [events]);

  // Actions
  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const addBeneficiary = (newPartner) => {
    setBeneficiaries(prev => [...prev, { ...newPartner, id: Date.now(), date: new Date().toLocaleDateString() }]);
  };
  const updateBeneficiary = (id, updatedPartner) => {
    setBeneficiaries(prev => prev.map(b => b.id === id ? { ...updatedPartner, id } : b));
  };
  // Removed confirmation for deletion
  const deleteBeneficiary = (id) => setBeneficiaries(prev => prev.filter(b => b.id !== id));

  const addDonation = (newDonation) => {
    setDonations(prev => [...prev, { ...newDonation, id: Date.now() }]);
  };
  const updateDonation = (id, updated) => {
    setDonations(prev => prev.map(d => d.id === id ? { ...updated, id } : d));
  };
  // Removed confirmation for deletion
  const deleteDonation = (id) => setDonations(prev => prev.filter(d => d.id !== id));

  const addEvent = (newEvent) => {
    setEvents(prev => [...prev, { ...newEvent, id: Date.now() }]);
  };
  const updateEvent = (id, updated) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...updated, id } : e));
  };
  // Removed confirmation for deletion
  const deleteEvent = (id) => setEvents(prev => prev.filter(e => e.id !== id));

  // Settings Action: Removed window.confirm alert
  const resetAppData = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <BeneficiaryContext.Provider value={{
      beneficiaries, addBeneficiary, updateBeneficiary, deleteBeneficiary,
      donations, addDonation, updateDonation, deleteDonation,
      events, addEvent, updateEvent, deleteEvent,
      darkMode, toggleDarkMode, resetAppData
    }}>
      {children}
    </BeneficiaryContext.Provider>
  );
};

export const useBeneficiaries = () => {
  const context = useContext(BeneficiaryContext);
  if (!context) throw new Error("useBeneficiaries must be used within a BeneficiaryProvider");
  return context;
};