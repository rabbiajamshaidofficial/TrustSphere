import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { BeneficiaryProvider } from './context/BeneficiaryContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import ImpactDashboard from './pages/ImpactDashboard';
import Donations from './pages/Donations';
import Beneficiaries from './pages/Beneficiaries';
import Events from './pages/Events';
import Settings from './pages/Settings';
import SearchFilter from './pages/SearchFilter';
import { Menu, X } from 'lucide-react';

// Utility to reset scroll position on route change
const ScrollRestoration = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <BeneficiaryProvider>
      <Router>
        <ScrollRestoration />
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
          {/* Floating Scroll To Top Button */}
          <ScrollToTop />

          <Routes>
            {/* LANDING PAGE */}
            <Route path="/" element={<><Navbar /><Landing /><Footer /></>} />

            {/* IMPACT DASHBOARD */}
            <Route path="/impact" element={<ImpactDashboard />} />

            {/* DASHBOARD LAYOUTS */}
            {[
              { path: '/dashboard', component: <Dashboard /> },
              { path: '/donations', component: <Donations /> },
              { path: '/beneficiaries', component: <Beneficiaries /> },
              { path: '/events', component: <Events /> },
              { path: '/search', component: <SearchFilter /> },
              { path: '/settings', component: <Settings /> }
            ].map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={
                  <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
                    {/* Mobile Backdrop */}
                    {sidebarOpen && (
                      <div 
                        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                      />
                    )}

                    <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                    
                    <div className="flex-1 flex flex-col overflow-hidden w-full">
                      {/* Mobile Header with Toggle */}
                      <header className="lg:hidden flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">TS</span>
                          </div>
                          <span className="font-bold dark:text-white">TrustSphere</span>
                        </div>
                        <button 
                          onClick={toggleSidebar}
                          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                      </header>

                      <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
                        {route.component}
                      </main>
                    </div>
                  </div>
                }
              />
            ))}
          </Routes>
        </div>
      </Router>
    </BeneficiaryProvider>
  );
}

export default App;