import moment from 'moment';

export const initialMovies = [
  { id: 1, title: 'Inception', genre: 'Sci-Fi', rating: 8.8, price: 350, seats: 200, shows: 12, revenue: 84000, status: 'Running', poster: '🎬', director: 'Christopher Nolan', duration: '148 min' },
  { id: 2, title: 'The Dark Knight', genre: 'Action', rating: 9.0, price: 400, seats: 250, shows: 15, revenue: 150000, status: 'Running', poster: '🦇', director: 'Christopher Nolan', duration: '152 min' },
  { id: 3, title: 'Interstellar', genre: 'Sci-Fi', rating: 8.6, price: 380, seats: 180, shows: 10, revenue: 68400, status: 'Running', poster: '🚀', director: 'Christopher Nolan', duration: '169 min' },
  { id: 4, title: 'Avengers: Endgame', genre: 'Action', rating: 8.4, price: 450, seats: 300, shows: 20, revenue: 270000, status: 'Housefull', poster: '⚡', director: 'Russo Brothers', duration: '181 min' },
  { id: 5, title: 'Oppenheimer', genre: 'Drama', rating: 8.5, price: 420, seats: 220, shows: 14, revenue: 129360, status: 'Running', poster: '💥', director: 'Christopher Nolan', duration: '180 min' },
  { id: 6, title: 'Barbie', genre: 'Comedy', rating: 7.0, price: 300, seats: 150, shows: 8, revenue: 36000, status: 'Ended', poster: '🌸', director: 'Greta Gerwig', duration: '114 min' },
  { id: 7, title: 'Dune: Part Two', genre: 'Sci-Fi', rating: 8.7, price: 430, seats: 260, shows: 18, revenue: 201240, status: 'Running', poster: '🏜️', director: 'Denis Villeneuve', duration: '166 min' },
  { id: 8, title: 'The Godfather', genre: 'Crime', rating: 9.2, price: 250, seats: 100, shows: 5, revenue: 12500, status: 'Special', poster: '🤵', director: 'Francis Ford Coppola', duration: '175 min' },
];

export const initialUsers = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com', role: 'Admin', joined: '2024-01-15', bookings: 24, spent: 8400, status: 'Active', avatar: 'AS' },
  { id: 2, name: 'Priya Patel', email: 'priya@example.com', role: 'User', joined: '2024-02-20', bookings: 18, spent: 5400, status: 'Active', avatar: 'PP' },
  { id: 3, name: 'Rahul Verma', email: 'rahul@example.com', role: 'User', joined: '2024-03-05', bookings: 9, spent: 3150, status: 'Active', avatar: 'RV' },
  { id: 4, name: 'Sneha Gupta', email: 'sneha@example.com', role: 'Manager', joined: '2024-01-28', bookings: 31, spent: 11160, status: 'Active', avatar: 'SG' },
  { id: 5, name: 'Vikram Singh', email: 'vikram@example.com', role: 'User', joined: '2024-04-10', bookings: 5, spent: 1750, status: 'Inactive', avatar: 'VS' },
  { id: 6, name: 'Ananya Roy', email: 'ananya@example.com', role: 'User', joined: '2024-05-01', bookings: 12, spent: 3600, status: 'Active', avatar: 'AR' },
  { id: 7, name: 'Karan Mehta', email: 'karan@example.com', role: 'Manager', joined: '2024-02-14', bookings: 22, spent: 9240, status: 'Active', avatar: 'KM' },
  { id: 8, name: 'Deepa Nair', email: 'deepa@example.com', role: 'User', joined: '2024-06-03', bookings: 3, spent: 900, status: 'Active', avatar: 'DN' },
];

export const initialTickets = [
  { id: 'TK001', user: 'Aarav Sharma', movie: 'Inception', date: '2025-06-20', seats: 2, amount: 700, status: 'Confirmed', show: '7:00 PM' },
  { id: 'TK002', user: 'Priya Patel', movie: 'The Dark Knight', date: '2025-06-21', seats: 4, amount: 1600, status: 'Pending', show: '4:00 PM' },
  { id: 'TK003', user: 'Rahul Verma', movie: 'Interstellar', date: '2025-06-22', seats: 1, amount: 380, status: 'Confirmed', show: '10:00 AM' },
  { id: 'TK004', user: 'Sneha Gupta', movie: 'Avengers: Endgame', date: '2025-06-23', seats: 6, amount: 2700, status: 'Confirmed', show: '2:00 PM' },
  { id: 'TK005', user: 'Vikram Singh', movie: 'Oppenheimer', date: '2025-06-18', seats: 2, amount: 840, status: 'Cancelled', show: '5:30 PM' },
  { id: 'TK006', user: 'Ananya Roy', movie: 'Dune: Part Two', date: '2025-06-24', seats: 3, amount: 1290, status: 'Pending', show: '8:00 PM' },
  { id: 'TK007', user: 'Karan Mehta', movie: 'Inception', date: '2025-06-25', seats: 2, amount: 700, status: 'Confirmed', show: '7:00 PM' },
  { id: 'TK008', user: 'Deepa Nair', movie: 'The Dark Knight', date: '2025-06-19', seats: 1, amount: 400, status: 'Refunded', show: '1:00 PM' },
  { id: 'TK009', user: 'Aarav Sharma', movie: 'Dune: Part Two', date: '2025-06-26', seats: 4, amount: 1720, status: 'Confirmed', show: '6:00 PM' },
  { id: 'TK010', user: 'Priya Patel', movie: 'Oppenheimer', date: '2025-06-27', seats: 2, amount: 840, status: 'Pending', show: '9:00 PM' },
  { id: 'TK011', user: 'Rahul Verma', movie: 'Avengers: Endgame', date: '2025-06-28', seats: 3, amount: 1350, status: 'Confirmed', show: '3:00 PM' },
  { id: 'TK012', user: 'Sneha Gupta', movie: 'Barbie', date: '2025-06-15', seats: 5, amount: 1500, status: 'Cancelled', show: '12:00 PM' },
];

export const revenueData = [
  { month: 'Jan', revenue: 42000, tickets: 120, users: 18 },
  { month: 'Feb', revenue: 58000, tickets: 165, users: 24 },
  { month: 'Mar', revenue: 51000, tickets: 143, users: 20 },
  { month: 'Apr', revenue: 75000, tickets: 200, users: 31 },
  { month: 'May', revenue: 92000, tickets: 248, users: 42 },
  { month: 'Jun', revenue: 85000, tickets: 228, users: 38 },
  { month: 'Jul', revenue: 110000, tickets: 290, users: 55 },
  { month: 'Aug', revenue: 98000, tickets: 262, users: 47 },
  { month: 'Sep', revenue: 87000, tickets: 235, users: 43 },
  { month: 'Oct', revenue: 120000, tickets: 320, users: 60 },
  { month: 'Nov', revenue: 134000, tickets: 358, users: 72 },
  { month: 'Dec', revenue: 156000, tickets: 415, users: 88 },
];

export const genreData = [
  { name: 'Action', value: 35, color: '#6366f1' },
  { name: 'Sci-Fi', value: 28, color: '#8b5cf6' },
  { name: 'Drama', value: 18, color: '#ec4899' },
  { name: 'Comedy', value: 12, color: '#f59e0b' },
  { name: 'Crime', value: 7, color: '#10b981' },
];

export const calendarEvents = [
  { id: 1, title: 'Inception - 7:00 PM', start: moment().toDate(), end: moment().add(2, 'hours').toDate(), color: '#6366f1' },
  { id: 2, title: 'Dark Knight - 4:00 PM', start: moment().add(1, 'days').toDate(), end: moment().add(1, 'days').add(2.5, 'hours').toDate(), color: '#8b5cf6' },
  { id: 3, title: 'Interstellar - 10:00 AM', start: moment().add(2, 'days').toDate(), end: moment().add(2, 'days').add(3, 'hours').toDate(), color: '#ec4899' },
  { id: 4, title: 'Avengers: Endgame - 2:00 PM', start: moment().add(3, 'days').toDate(), end: moment().add(3, 'days').add(3, 'hours').toDate(), color: '#f59e0b' },
  { id: 5, title: 'Oppenheimer - 5:30 PM', start: moment().add(4, 'days').toDate(), end: moment().add(4, 'days').add(3, 'hours').toDate(), color: '#10b981' },
  { id: 6, title: 'Dune: Part Two - 8:00 PM', start: moment().add(5, 'days').toDate(), end: moment().add(5, 'days').add(2.5, 'hours').toDate(), color: '#6366f1' },
  { id: 7, title: 'Staff Meeting', start: moment().add(2, 'days').set({ hour: 10, minute: 0 }).toDate(), end: moment().add(2, 'days').set({ hour: 11, minute: 0 }).toDate(), color: '#ef4444' },
  { id: 8, title: 'Inception - 10:00 AM', start: moment().subtract(1, 'days').toDate(), end: moment().subtract(1, 'days').add(2, 'hours').toDate(), color: '#6366f1' },
];

export const kanbanColumns = {
  pending: {
    id: 'pending', title: 'Pending', color: 'yellow',
    tickets: ['TK002', 'TK006', 'TK010'],
  },
  confirmed: {
    id: 'confirmed', title: 'Confirmed', color: 'green',
    tickets: ['TK001', 'TK003', 'TK004', 'TK007', 'TK009', 'TK011'],
  },
  cancelled: {
    id: 'cancelled', title: 'Cancelled', color: 'red',
    tickets: ['TK005', 'TK012'],
  },
  refunded: {
    id: 'refunded', title: 'Refunded', color: 'blue',
    tickets: ['TK008'],
  },
};
