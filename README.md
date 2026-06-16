# Frontend — Tailor Management System

The frontend is a React single-page application built with Vite and TypeScript. It provides the UI for managing clients, invoices, expenses, income, and viewing business analytics dashboards.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI component framework |
| Vite | Build tool and dev server |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| React Icons | Icon library |
| GraphQL | API communication |

---

## Project Structure

```
tailoring_system/
├── public/
│   ├── static/                        # Static assets
├── src/
│   ├── main.jsx                       # Application entry point
│   ├── App.jsx                        # Root component and routing
│   ├── components/                    # Shared/reusable UI components
│   │   ├── admin/                     # Admin UI components.
│   │   │   └── ui/                    # Buttons, inputs, modals, cards, tables

│   │   ├── login-page/                # Login page components.
│   │   ├── user/                      # User UI components.
│   │   │   ├── calendar-page/         # Calendar page components
│   │   │   ├── clients-page/          # clients page components
│   │   │   ├── dashboard-page/        # Dashboard page components
│   │   │   ├── expInc-page/           # Expense-Income page components
│   │   │   ├── history-page/          # History page components
│   │   │   ├── orders-page/           # Orders page components
│   │   │   ├── settings-page/         # Settings page components
│   │   │   ├── UI/                    # Minimalistic UI components (loading spinners, Cards, loading skeletons etc)
│   │   ├── contexts/                  # App Context.
│   │   ├── firebaseStorage/           # Firebase Files storage.
│   │   ├── MUI/                       # Material UI theme.
│   │   ├── mutations/                 # Graphql mutations and queries
│   │   ├── pages/                     # App Pages (AdminDashboard, CalendarPage ClientsPage, LoginPage etc).
│   │   └── utils/                     # Helper functions
├── .env                               # Environment variable template
├── index.html
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
├── postcss.config.js                  # Environment variable template
└── package.json
```

---

## Prerequisites

- Node.js v18+
- The backend server running and accessible

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:4000/graphql
```

### 3. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build for production (outputs to `dist/`) |

---

## Application Modules

### Clients
Browse and search your client list, view individual client profiles, and manage client details including contact information and order history.

### Invoices
Create and manage invoices linked to clients. Track payment status (paid, unpaid, overdue) and view invoice totals. Supports filtering by client and date range.

### Expenses
Log and categorise business expenses. Filter by date or category and view spending summaries.

### Income
Record income entries alongside invoices for a complete picture of cash flow.

### Analytics & Trends
Visual dashboard showing:
- Monthly income vs expense bar/line charts
- Profit trend over time
- Summary cards (total revenue, total expenses, net profit)

---

## Styling

The application uses Tailwind CSS with a utility-first approach. Global styles and theme configuration are in `tailwind.config.ts`. Custom reusable class patterns are kept in component files — avoid adding custom CSS unless Tailwind utilities are insufficient.

---

## GraphQL Integration

Queries and mutations live in `src/mutations/`. Each module (clients, invoices, etc.) has its own file. The app communicates with the backend GraphQL endpoint defined in `VITE_API_URL`.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | Yes | Backend GraphQL endpoint URL |

> All Vite environment variables must be prefixed with `VITE_` to be accessible in the browser bundle.

---

## Building for Production

```bash
npm run build
```

The compiled output is placed in `dist/`. You can serve it with any static file server (Nginx, Vercel, Netlify, etc.).
