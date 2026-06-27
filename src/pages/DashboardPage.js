import React from 'react';
import { Users, Ticket, Film, IndianRupee, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/dashboard/StatCard';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import { revenueData, genreData } from '../data/mockData';

export default function DashboardPage() {
  const { state } = useApp();
  const totalRevenue = state.movies.reduce((s, m) => s + m.revenue, 0);
  const confirmedTickets = state.tickets.filter(t => t.status === 'Confirmed').length;
  const activeUsers = state.users.filter(u => u.status === 'Active').length;

  const recentTickets = [...state.tickets].slice(0, 5);

  const STATUS_COLORS = {
    Confirmed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    Pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    Cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    Refunded: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  };

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={IndianRupee} label="Total Revenue" value={`₹${(totalRevenue / 1000).toFixed(0)}K`} sub="All time earnings" trend={12.5} color="indigo" />
        <StatCard icon={Ticket} label="Tickets Sold" value={confirmedTickets} sub="This month" trend={8.2} color="purple" />
        <StatCard icon={Users} label="Active Users" value={activeUsers} sub={`of ${state.users.length} total`} trend={5.1} color="pink" />
        <StatCard icon={Film} label="Movies Running" value={state.movies.filter(m => m.status === 'Running').length} sub="Currently active" trend={-2.4} color="emerald" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue Area Chart */}
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Revenue Overview</h3>
              <p className="text-xs text-slate-400">Monthly revenue 2024</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full font-medium">
              <TrendingUp size={12} /> +18.4% YoY
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${v/1000}K`} />
              <Tooltip formatter={(v) => [`₹${v.toLocaleString()}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Genre Pie */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Bookings by Genre</h3>
          <p className="text-xs text-slate-400 mb-4">Distribution this month</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={genreData} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={75}>
                {genreData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, 'Share']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {genreData.map(g => (
              <div key={g.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: g.color }} />
                  <span className="text-slate-600 dark:text-slate-300">{g.name}</span>
                </div>
                <span className="font-medium text-slate-800 dark:text-white">{g.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Tickets */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Recent Bookings</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                {['Ticket ID', 'User', 'Movie', 'Date', 'Amount', 'Status'].map(h => (
                  <th key={h} className="pb-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
              {recentTickets.map(t => (
                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="py-3 font-mono text-xs text-indigo-600 dark:text-indigo-400">{t.id}</td>
                  <td className="py-3 text-slate-700 dark:text-slate-200">{t.user}</td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{t.movie}</td>
                  <td className="py-3 text-slate-500 dark:text-slate-400">{t.date}</td>
                  <td className="py-3 font-medium text-slate-800 dark:text-white">₹{t.amount.toLocaleString()}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[t.status]}`}>{t.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
