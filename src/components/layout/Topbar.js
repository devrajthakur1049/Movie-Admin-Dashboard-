import React from 'react';
import { useLocation } from 'react-router-dom';
import { Sun, Moon, Bell, Search } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/movies': 'Movies',
  '/tickets': 'Tickets',
  '/users': 'Users',
  '/kanban': 'Kanban Board',
  '/calendar': 'Calendar',
  '/analytics': 'Analytics',
};

export default function Topbar() {
  const { dark, toggleTheme } = useTheme();
  const { state } = useApp();
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || 'Dashboard';
  const pendingCount = state.tickets.filter(t => t.status === 'Pending').length;

  return (
    <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between px-6 flex-shrink-0">
      <div>
        <h1 className="text-lg font-semibold text-slate-800 dark:text-white">{title}</h1>
        <p className="text-xs text-slate-400">Movie Booking Admin System</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-slate-100 dark:bg-slate-700 rounded-xl px-3 py-2">
          <Search size={15} className="text-slate-400" />
          <input
            className="bg-transparent text-sm text-slate-600 dark:text-slate-300 placeholder-slate-400 outline-none w-40"
            placeholder="Search..."
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
          <Bell size={17} />
          {pendingCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
              {pendingCount}
            </span>
          )}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
        >
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </header>
  );
}
