import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell, RadialBarChart, RadialBar
} from 'recharts';
import { revenueData, genreData } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { TrendingUp, TrendingDown, Users, Ticket, Film, IndianRupee } from 'lucide-react';

const ticketData = revenueData.map(d => ({ ...d, cancelled: Math.floor(d.tickets * 0.12), refunded: Math.floor(d.tickets * 0.05) }));

export default function AnalyticsPage() {
  const { state } = useApp();

  const totalRevenue = state.movies.reduce((s, m) => s + m.revenue, 0);
  const avgRating = (state.movies.reduce((s, m) => s + m.rating, 0) / state.movies.length).toFixed(1);

  const topMovies = [...state.movies].sort((a, b) => b.revenue - a.revenue).slice(0, 5).map(m => ({
    name: m.title.length > 12 ? m.title.slice(0, 12) + '…' : m.title,
    revenue: m.revenue,
    shows: m.shows,
  }));

  const userActivity = revenueData.map(d => ({
    month: d.month,
    newUsers: d.users,
    active: Math.floor(d.users * 0.8),
    retention: Math.floor(70 + Math.random() * 20),
  }));

  return (
    <div className="space-y-5">
      {/* KPI Row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Annual Revenue', value: `₹${(totalRevenue/100000).toFixed(1)}L`, icon: IndianRupee, trend: '+18.4%', up: true, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:text-indigo-400' },
          { label: 'Total Tickets', value: state.tickets.length, icon: Ticket, trend: '+8.2%', up: true, color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20 dark:text-purple-400' },
          { label: 'Avg Rating', value: avgRating + ' ⭐', icon: Film, trend: '+0.3', up: true, color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:text-yellow-400' },
          { label: 'Total Users', value: state.users.length, icon: Users, trend: '-2.1%', up: false, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400' },
        ].map(k => (
          <div key={k.label} className="card p-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${k.color}`}>
              <k.icon size={18} />
            </div>
            <p className="text-xl font-bold text-slate-800 dark:text-white">{k.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{k.label}</p>
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${k.up ? 'text-emerald-600' : 'text-red-500'}`}>
              {k.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {k.trend} vs last year
            </div>
          </div>
        ))}
      </div>

      {/* Revenue + Tickets charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Monthly Revenue</h3>
          <p className="text-xs text-slate-400 mb-4">2024 — all revenue in ₹</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${v/1000}K`} />
              <Tooltip formatter={v => [`₹${v.toLocaleString()}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#aGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Ticket Sales</h3>
          <p className="text-xs text-slate-400 mb-4">Confirmed vs Cancelled vs Refunded</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={ticketData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="tickets" name="Confirmed" fill="#6366f1" radius={[3,3,0,0]} />
              <Bar dataKey="cancelled" name="Cancelled" fill="#f87171" radius={[3,3,0,0]} />
              <Bar dataKey="refunded" name="Refunded" fill="#60a5fa" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Movies + Genre */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="card p-5 xl:col-span-2">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Top Movies by Revenue</h3>
          <p className="text-xs text-slate-400 mb-4">All-time earnings per movie</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={topMovies} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={v => `₹${v/1000}K`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={80} />
              <Tooltip formatter={v => [`₹${v.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#8b5cf6" radius={[0,4,4,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Genre Popularity</h3>
          <p className="text-xs text-slate-400 mb-4">Booking share by genre</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={genreData} dataKey="value" cx="50%" cy="50%" outerRadius={70}>
                {genreData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={v => [`${v}%`]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {genreData.map(g => (
              <div key={g.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ background: g.color }} />
                <span className="text-xs text-slate-600 dark:text-slate-300 flex-1">{g.name}</span>
                <div className="flex items-center gap-2 flex-1">
                  <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${g.value}%`, background: g.color }} />
                  </div>
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200 w-8 text-right">{g.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Growth */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">User Growth & Retention</h3>
        <p className="text-xs text-slate-400 mb-4">Monthly new users vs active users</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={userActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="newUsers" name="New Users" stroke="#6366f1" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="active" name="Active Users" stroke="#10b981" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
