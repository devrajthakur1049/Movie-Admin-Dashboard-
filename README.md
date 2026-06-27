# Movie Admin Dashboard — Week 3 Assignment

**Course:** MERN Stack Mastery  
**Topic:** Routing & Context API

---

## 🎬 Features Implemented

### Core Pages (React Router v6)
| Route | Page |
|---|---|
| `/dashboard` | Overview with stats, charts, recent bookings |
| `/movies` | Movie management — CRUD + filter + pagination |
| `/tickets` | Ticket management — CRUD + filter + pagination |
| `/users` | User management — CRUD + filter + pagination |
| `/kanban` | Drag & Drop Kanban board (`@hello-pangea/dnd`) |
| `/calendar` | Show Schedule (`react-big-calendar`) |
| `/analytics` | Charts & Insights (`recharts`) |

### React Concepts
- **Context API** — `ThemeContext` (dark/light), `AppContext` (global state with `useReducer`)
- **React Router v6** — Nested routes, `NavLink`, `Outlet`
- **useState, useEffect, useMemo, useReducer** — throughout
- **Dark/Light Theme Toggle** — persists in localStorage
- **Responsive Design** — Tailwind CSS, mobile-friendly sidebar

### UI Libraries
- **Tailwind CSS** — utility-first styling
- **Lucide React** — icons
- **Recharts** — Area, Bar, Line, Pie charts
- **react-big-calendar + moment** — Calendar with month/week/day/agenda views
- **@hello-pangea/dnd** — Drag & Drop Kanban

---

## 🚀 How to Run

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
```

---

## 📁 Project Structure

```
src/
├── App.js                   # Router setup
├── context/
│   ├── ThemeContext.js       # Dark/Light theme (Context API)
│   └── AppContext.js         # Global state (useReducer + Context)
├── data/
│   └── mockData.js           # All mock data
├── components/
│   ├── layout/
│   │   ├── Layout.js         # Sidebar + Topbar wrapper
│   │   ├── Sidebar.js        # Collapsible sidebar with NavLinks
│   │   └── Topbar.js         # Header with theme toggle + notifications
│   └── dashboard/
│       └── StatCard.js       # Reusable stat card
└── pages/
    ├── DashboardPage.js      # Overview
    ├── MoviesPage.js         # Movies CRUD
    ├── TicketsPage.js        # Tickets CRUD
    ├── UsersPage.js          # Users CRUD
    ├── KanbanPage.js         # Drag & Drop board
    ├── CalendarPage.js       # Show schedule
    └── AnalyticsPage.js      # Charts & analytics
```
