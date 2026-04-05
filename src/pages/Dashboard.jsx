import React from 'react';
import { motion } from 'framer-motion';
import { useBeneficiaries } from '../context/BeneficiaryContext';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  TrendingUp, Users, Calendar, DollarSign, 
  Award 
} from 'lucide-react';

const data = [
  { name: 'Jan', amount: 4000 },
  { name: 'Feb', amount: 3000 },
  { name: 'Mar', amount: 5000 },
  { name: 'Apr', amount: 4500 },
  { name: 'May', amount: 6200 },
  { name: 'Jun', amount: 5800 },
];

const Dashboard = () => {
  const { beneficiaries, donations, events, darkMode } = useBeneficiaries();

  const totalDonated = donations.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
  const recentList = [...beneficiaries].reverse().slice(0, 4);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-7xl mx-auto space-y-6 md:space-y-10 pb-12 px-4 sm:px-6 lg:px-8"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-6">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome back, Umer
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-lg">
            Here's what's happening with your impact today.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 w-fit shadow-sm">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Last updated just now</span>
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard 
          icon={<DollarSign size={22} />} 
          label="Total Donations" 
          value={`$${totalDonated.toLocaleString()}`} 
          trend="Live Total" 
          color="from-blue-500 to-indigo-600" 
        />
        <StatCard 
          icon={<Users size={22} />} 
          label="Active Beneficiaries" 
          value={beneficiaries.length} 
          trend="+4.2%" 
          color="from-emerald-500 to-teal-600" 
        />
        <StatCard 
          icon={<Calendar size={22} />} 
          label="Upcoming Events" 
          value={events.length} 
          trend={events.length > 0 ? `Next: ${events[0].title}` : "No events"} 
          color="from-amber-500 to-orange-600" 
        />
        <StatCard 
          icon={<TrendingUp size={22} />} 
          label="Monthly Growth" 
          value="18%" 
          trend="vs last month" 
          color="from-purple-500 to-violet-600" 
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Chart Card */}
        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Donation Trends</h3>
            <div className="text-[10px] uppercase tracking-wider font-bold px-3 py-1 bg-slate-50 dark:bg-slate-800 text-slate-500 rounded-lg">
              6 Months
            </div>
          </div>
          <div className="h-[250px] md:h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={darkMode ? 0.3 : 0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: darkMode ? '#0f172a' : '#ffffff', 
                    borderColor: darkMode ? '#1e293b' : '#f1f5f9',
                    borderRadius: '16px',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area 
                  type="natural" 
                  dataKey="amount" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorAmt)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Beneficiaries Card */}
        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Beneficiaries</h3>
            <button className="text-blue-600 dark:text-blue-400 text-sm font-semibold hover:opacity-70 transition-opacity">
              View All
            </button>
          </div>
          
          <div className="space-y-3">
            {recentList.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all group">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <Award size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 dark:text-white truncate text-sm md:text-base">{item.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{item.location}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <span className="text-[10px] font-bold px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-lg uppercase">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
            {recentList.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-400 text-sm">No recent activity found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const StatCard = ({ icon, label, value, trend, color }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group"
  >
    <div className={`absolute -right-4 -top-4 w-20 h-20 bg-gradient-to-br ${color} opacity-[0.03] dark:opacity-[0.07] rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`} />
    
    <div className="flex items-center justify-between mb-6">
      <div className={`p-2.5 rounded-xl bg-gradient-to-br ${color} text-white shadow-lg shadow-blue-500/10`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg uppercase tracking-tight">
        {trend}
      </span>
    </div>
    
    <div>
      <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
        {value}
      </h2>
      <p className="text-xs font-bold text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-wider">
        {label}
      </p>
    </div>
  </motion.div>
);

export default Dashboard;