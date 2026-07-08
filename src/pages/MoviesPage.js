import React, { useState, useMemo } from 'react';
import { Plus, Search, Edit2, Trash2, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MovieForm, { EMPTY_FORM } from '../components/MovieForm';

const GENRES = ['All', 'Action', 'Sci-Fi', 'Drama', 'Comedy', 'Crime'];
const STATUS_COLORS = {
  Running: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Housefull: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  Ended: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400',
  Special: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
};

const PAGE_SIZE = 5;

export default function MoviesPage() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null); // null | 'add' | 'edit'
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);

  const filtered = useMemo(() => {
    return state.movies.filter(m => {
      const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) || m.director.toLowerCase().includes(search.toLowerCase());
      const matchGenre = genre === 'All' || m.genre === genre;
      return matchSearch && matchGenre;
    });
  }, [state.movies, search, genre]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openAdd = () => { setForm(EMPTY_FORM); setModal('add'); };
  const openEdit = (m) => { setForm({ ...m }); setEditId(m.id); setModal('edit'); };

  const handleSubmit = () => {
    if (modal === 'add') {
      dispatch({ 
        type: 'ADD_MOVIE', 
        payload: { ...form, id: Date.now(), revenue: form.price * form.seats * form.shows * 0.6 } 
      });
      dispatch({ 
        type: 'ADD_NOTIFICATION', 
        payload: { 
          id: Date.now(), 
          type: 'success', 
          title: 'Movie Added', 
          message: `"${form.title}" has been successfully added to the database.` 
        } 
      });
    } else {
      dispatch({ type: 'UPDATE_MOVIE', payload: { ...form, id: editId } });
      dispatch({ 
        type: 'ADD_NOTIFICATION', 
        payload: { 
          id: Date.now(), 
          type: 'success', 
          title: 'Movie Updated', 
          message: `"${form.title}" has been successfully updated.` 
        } 
      });
    }
    setModal(null);
  };

  const handleDelete = (id, title) => {
    if (window.confirm('Delete this movie?')) {
      dispatch({ type: 'DELETE_MOVIE', payload: id });
      dispatch({ 
        type: 'ADD_NOTIFICATION', 
        payload: { 
          id: Date.now(), 
          type: 'success', 
          title: 'Movie Deleted', 
          message: `"${title}" has been removed from the database.` 
        } 
      });
    }
  };

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {GENRES.map(g => (
            <button key={g} onClick={() => { setGenre(g); setPage(1); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${genre === g ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
              {g}
            </button>
          ))}
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 rounded-xl px-3 py-2 flex-1">
            <Search size={14} className="text-slate-400" />
            <input className="bg-transparent text-sm outline-none text-slate-700 dark:text-slate-200 placeholder-slate-400 w-full" placeholder="Search movies..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <button onClick={openAdd} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
            <Plus size={15} /> Add
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-700/50">
              <tr>
                {['Movie', 'Genre', 'Rating', 'Price', 'Shows', 'Revenue', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {paged.map(m => (
                <tr key={m.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{m.poster}</span>
                      <div>
                        <p className="font-medium text-slate-800 dark:text-white">{m.title}</p>
                        <p className="text-xs text-slate-400">{m.director} · {m.duration}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{m.genre}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-slate-700 dark:text-slate-200 font-medium">{m.rating}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">₹{m.price}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{m.shows}</td>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-white">₹{(m.revenue / 1000).toFixed(1)}K</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[m.status]}`}>{m.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(m)} className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"><Edit2 size={14} /></button>
                      <button onClick={() => handleDelete(m.id, m.title)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-slate-700">
          <span className="text-xs text-slate-400">Showing {Math.min((page-1)*PAGE_SIZE+1, filtered.length)}–{Math.min(page*PAGE_SIZE, filtered.length)} of {filtered.length}</span>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1} className="p-1.5 rounded-lg disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300">
              <ChevronLeft size={15} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
              <button key={n} onClick={() => setPage(n)} className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${n === page ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>{n}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages} className="p-1.5 rounded-lg disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-700">
              <h2 className="font-semibold text-slate-800 dark:text-white">{modal === 'add' ? 'Add Movie' : 'Edit Movie'}</h2>
              <button onClick={() => setModal(null)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            <div className="p-5">
              <MovieForm 
                form={form} 
                setForm={setForm} 
                onSubmit={handleSubmit} 
                onCancel={() => setModal(null)} 
                mode={modal} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
