import React, { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import { calendarEvents } from '../data/mockData';

const localizer = momentLocalizer(moment);

export default function CalendarPage() {
  const [events] = useState(calendarEvents);
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState('month');

  const eventStyleGetter = (event) => ({
    style: {
      backgroundColor: event.color || '#6366f1',
      borderRadius: '6px',
      border: 'none',
      color: 'white',
      fontSize: '12px',
      padding: '2px 6px',
    }
  });

  return (
    <div className="space-y-4">
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Show Schedule</h2>
            <p className="text-xs text-slate-400">All upcoming movie shows and events</p>
          </div>
          <div className="flex gap-2">
            {['month', 'week', 'day', 'agenda'].map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${view === v ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
                {v}
              </button>
            ))}
          </div>
        </div>

        <div style={{ height: 520 }} className="rbc-calendar-wrapper">
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            view={view}
            onView={setView}
            eventPropGetter={eventStyleGetter}
            onSelectEvent={event => setSelected(event)}
            style={{ height: '100%' }}
            popup
          />
        </div>
      </div>

      {/* Upcoming Shows */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Upcoming Shows</h3>
        <div className="space-y-2">
          {events
            .filter(e => new Date(e.start) >= new Date())
            .sort((a, b) => new Date(a.start) - new Date(b.start))
            .slice(0, 5)
            .map(e => (
              <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: e.color }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{e.title}</p>
                  <p className="text-xs text-slate-400">{moment(e.start).format('ddd, MMM D · h:mm A')}</p>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">{moment(e.start).fromNow()}</span>
              </div>
            ))}
        </div>
      </div>

      {/* Event Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-4 h-4 rounded-full" style={{ background: selected.color }} />
              <h2 className="font-semibold text-slate-800 dark:text-white">{selected.title}</h2>
            </div>
            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p>📅 {moment(selected.start).format('dddd, MMMM D, YYYY')}</p>
              <p>🕐 {moment(selected.start).format('h:mm A')} – {moment(selected.end).format('h:mm A')}</p>
              <p>⏱ Duration: {moment(selected.end).diff(moment(selected.start), 'minutes')} minutes</p>
            </div>
            <button onClick={() => setSelected(null)} className="mt-5 w-full py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
