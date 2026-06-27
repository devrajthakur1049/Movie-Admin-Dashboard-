import React, { useState, useMemo } from 'react';
import { Plus, Search, Trash2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const STATUSES = ['All', 'Confirmed', 'Pending', 'Cancelled', 'Refunded'];
const STATUS_COLORS = {
  Confirmed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  Refunded: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
};
const PAGE_SIZE = 8;
const EMPTY = { user: '', movie: '', date: '', seats: 2, amount: 700, status: 'Confirmed', show: '7:00 PM' };

export default function TicketsPage() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const filtered = useMemo(() => {
    return state.tickets.filter(t => {
      const q = search.toLowerCase();
      const matchSearch = t.user.toLowerCase().includes(q) || t.movie.toLowerCase().includes(q) || t.id.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || t.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [state.tickets, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleAdd = () => {
    if (!form.user || !form.movie) return;
    const id = 'TK' + String(state.tickets.length + 1).padStart(3, '0');
    dispatch({ type: 'ADD_TICKET', payload: { ...form, id, seats: +form.seats, amount: +form.amount } });
    setModal(false);
    setForm(EMPTY);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete ticket ' + id + '?')) dispatch({ type: 'DELETE_TICKET', payload: id });
  };

  const handleStatusChange = (id, newStatus) => {
    const t = state.tickets.find(t => t.id === id);
    if (t) dispatch({ type: 'UPDATE_TICKET', payload: { ...t, status: newStatus } });
  };

  return (
    <div className="space-y-5">
      <div className="card p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex gap-2 flex-wrap">
          {STATUSES.map(s => (
            <button key={s} onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${statusFilter === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 rounded-xl px-3 py-2">
            <Search size={14} className="text-slate-400" />
            <input className="bg-transparent text-sm outline-none text-slate-700 dark:text-slate-200 placeholder-slate-400 w-36" placeholder="Search..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <button onClick={() => setModal(true)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
            <Plus size={15} /> Add
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-700/50">
              <tr>
                {['Ticket ID', 'Customer', 'Movie', 'Date', 'Show', 'Seats', 'Amount', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {paged.map(t => (
                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-indigo-600 dark:text-indigo-400 font-medium">{t.id}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{t.user}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{t.movie}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">{t.date}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{t.show}</td>
                  <td className="px-4 py-3 text-center text-slate-700 dark:text-slate-200">{t.seats}</td>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-white">₹{t.amount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <select value={t.status}
                      onChange={e => handleStatusChange(t.id, e.target.value)}
                      className={`px-2 py-0.5 rounded-full text-xs font-medium border-0 outline-none cursor-pointer ${STATUS_COLORS[t.status]}`}
                      style={{ background: 'transparent' }}>
                      {STATUSES.filter(s => s !== 'All').map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleDelete(t.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-slate-700">
          <span className="text-xs text-slate-400">{filtered.length} tickets</span>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1} className="p-1.5 rounded-lg disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"><ChevronLeft size={15} /></button>
            <span className="text-xs text-slate-600 dark:text-slate-300">{page} / {totalPages}</span>
            <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages} className="p-1.5 rounded-lg disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"><ChevronRight size={15} /></button>
          </div>
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-sm">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-700">
              <h2 className="font-semibold text-slate-800 dark:text-white">New Ticket</h2>
              <button onClick={() => setModal(false)}><X size={18} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-3">
              {[['Customer Name', 'user'], ['Movie', 'movie'], ['Date', 'date'], ['Show Time', 'show']].map(([label, key]) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">{label}</label>
                  <input value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:border-indigo-500" />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                {[['Seats', 'seats'], ['Amount (₹)', 'amount']].map(([label, key]) => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">{label}</label>
                    <input type="number" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:border-indigo-500" />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-slate-100 dark:border-slate-700">
              <button onClick={() => setModal(false)} className="flex-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 text-sm text-slate-600 dark:text-slate-300">Cancel</button>
              <button onClick={handleAdd} className="flex-1 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors">Add Ticket</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
