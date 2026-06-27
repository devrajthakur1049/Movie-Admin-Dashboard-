import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Film, Ticket, Users, Kanban,
  Calendar, BarChart3, ChevronLeft, ChevronRight, Clapperboard
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/movies', icon: Film, label: 'Movies' },
  { to: '/tickets', icon: Ticket, label: 'Tickets' },
  { to: '/users', icon: Users, label: 'Users' },
  { to: '/kanban', icon: Kanban, label: 'Kanban' },
  { to: '/calendar', icon: Calendar, label: 'Calendar' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();
  const open = state.sidebarOpen;

  return (
    <aside className={`fixed left-0 top-0 h-full z-30 flex flex-col transition-all duration-300 bg-slate-900 dark:bg-slate-950 ${open ? 'w-64' : 'w-16'}`}>
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-slate-700">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clapperboard size={18} className="text-white" />
          </div>
          {open && <span className="text-white font-bold text-lg truncate">MovieAdmin</span>}
        </div>
        <button
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-slate-700"
        >
          {open ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-link ${isActive
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`
            }
            title={!open ? label : undefined}
          >
            <Icon size={18} className="flex-shrink-0" />
            {open && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            AD
          </div>
          {open && (
            <div className="min-w-0">
              <p className="text-white text-xs font-medium truncate">Admin</p>
              <p className="text-slate-400 text-xs truncate">admin@movieadmin.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
