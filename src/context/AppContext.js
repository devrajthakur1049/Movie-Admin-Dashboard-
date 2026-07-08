import React, { createContext, useContext, useReducer } from 'react';
import { initialTickets, initialMovies, initialUsers } from '../data/mockData';

const AppContext = createContext();

const initialState = {
  tickets: initialTickets,
  movies: initialMovies,
  users: initialUsers,
  sidebarOpen: true,
  notifications: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TICKET':
      return { ...state, tickets: [action.payload, ...state.tickets] };
    case 'UPDATE_TICKET':
      return { ...state, tickets: state.tickets.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'DELETE_TICKET':
      return { ...state, tickets: state.tickets.filter(t => t.id !== action.payload) };
    case 'ADD_MOVIE':
      return { ...state, movies: [action.payload, ...state.movies] };
    case 'UPDATE_MOVIE':
      return { ...state, movies: state.movies.map(m => m.id === action.payload.id ? action.payload : m) };
    case 'DELETE_MOVIE':
      return { ...state, movies: state.movies.filter(m => m.id !== action.payload) };
    case 'ADD_USER':
      return { ...state, users: [action.payload, ...state.users] };
    case 'DELETE_USER':
      return { ...state, users: state.users.filter(u => u.id !== action.payload) };
    case 'MOVE_TICKET':
      return {
        ...state,
        tickets: state.tickets.map(t =>
          t.id === action.payload.id ? { ...t, status: action.payload.status } : t
        )
      };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications] };
    case 'REMOVE_NOTIFICATION':
      return { ...state, notifications: state.notifications.filter(n => n.id !== action.payload) };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
