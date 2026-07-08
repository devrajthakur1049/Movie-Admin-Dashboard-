import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const NOTIFICATION_STYLES = {
  success: {
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    icon: 'text-emerald-600 dark:text-emerald-400',
    title: 'text-emerald-800 dark:text-emerald-300',
  },
  error: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    border: 'border-red-200 dark:border-red-800',
    icon: 'text-red-600 dark:text-red-400',
    title: 'text-red-800 dark:text-red-300',
  },
  warning: {
    bg: 'bg-yellow-50 dark:bg-yellow-900/20',
    border: 'border-yellow-200 dark:border-yellow-800',
    icon: 'text-yellow-600 dark:text-yellow-400',
    title: 'text-yellow-800 dark:text-yellow-300',
  },
};

const ICONS = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertCircle,
};

export default function Notification() {
  const { state, dispatch } = useApp();

  useEffect(() => {
    if (state.notifications.length > 0) {
      const timer = setTimeout(() => {
        state.notifications.forEach(notification => {
          dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id });
        });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state.notifications, dispatch]);

  if (state.notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {state.notifications.map(notification => {
        const styles = NOTIFICATION_STYLES[notification.type] || NOTIFICATION_STYLES.success;
        const Icon = ICONS[notification.type] || ICONS.success;

        return (
          <div
            key={notification.id}
            className={`${styles.bg} ${styles.border} border rounded-xl shadow-lg p-4 flex items-start gap-3 min-w-80 animate-in slide-in-from-right-2`}
          >
            <Icon size={20} className={styles.icon} />
            <div className="flex-1">
              <p className={`font-medium text-sm ${styles.title}`}>{notification.title}</p>
              {notification.message && (
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{notification.message}</p>
              )}
            </div>
            <button
              onClick={() => dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id })}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
