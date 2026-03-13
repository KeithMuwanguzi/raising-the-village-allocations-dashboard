# Raising The Village — Budget Allocation Dashboard

A full-stack dashboard for managing program budget allocations across clusters and villages in rural development programs.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React (Next.js 15, App Router) + TypeScript |
| Styling | Tailwind CSS |
| State | Redux Toolkit (RTK) |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Node.js + Express + TypeScript |

## Pages

### Dashboard (`/`)
Analytics-focused overview of the program:
- **6 KPI cards** — clusters, villages, beneficiaries, seeds budget, tools budget, grand total
- **Budget by Cluster** — grouped bar chart (seeds vs tools per cluster)
- **Budget Distribution** — donut chart with centre total label and inline legend (seeds vs tools ratio)
- **Cluster Breakdown** — per-cluster progress bars showing % of grand total with village count and beneficiary figures
- **Top Villages by Budget** — horizontal bar chart of the top 6 villages by total budget

### Allocations (`/allocations`)
Full CRUD management for village budget allocations:
- **Table** — sortable columns, cluster filter, village search, pagination (5 rows/page)
- **Add / Edit** — slide-in modal form with real-time validation and auto-calculated total
- **Delete** — confirmation dialog before removal
- **Export CSV** — exports the current filtered view

### Settings (`/settings`)
Static account and programme information:
- Profile, Organisation, Notifications (interactive toggles), Security sections

## Layout

The app uses a persistent **AppShell** with:
- **Sidebar** — fixed left navigation (Dashboard, Allocations, Settings) with active-link highlighting. Collapses off-screen on mobile with a smooth slide transition.
- **TopBar** — sticky header showing the current page title, a notification indicator, and the logged-in user's avatar.
- **Responsive** — hamburger button on mobile opens/closes the sidebar with a backdrop overlay.

## Project Structure

```
RaisingTheVillage/
├── api/                          # Express REST API
│   ├── src/
│   │   ├── data/db.ts            # In-memory data store + seed data
│   │   ├── routes/allocations.ts # CRUD route handlers
│   │   ├── types/allocation.ts   # Shared TypeScript types
│   │   └── index.ts              # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/                     # Next.js app
    └── src/
        ├── app/                  # App Router pages
        │   ├── layout.tsx        # Root layout (AppShell wrapper)
        │   ├── page.tsx          # Dashboard page
        │   ├── allocations/
        │   │   └── page.tsx      # Allocations page
        │   ├── settings/
        │   │   └── page.tsx      # Settings page
        │   ├── providers.tsx     # Redux Provider
        │   └── globals.css
        ├── components/
        │   ├── layout/
        │   │   ├── AppShell.tsx  # Sidebar + TopBar wrapper
        │   │   ├── Sidebar.tsx   # Responsive sidebar nav
        │   │   └── TopBar.tsx    # Sticky top bar with user avatar
        │   ├── Dashboard/        # Analytics widgets
        │   ├── Allocations/      # Allocations page (table + modals)
        │   ├── Settings/         # Settings page
        │   ├── AllocationForm/   # Add/edit form with validation
        │   ├── BudgetTable/      # Sortable, filterable, paginated table
        │   ├── Charts/           # Bar chart + Donut chart
        │   ├── SummaryCards/     # 6 KPI cards
        │   └── ui/               # Modal, ConfirmDialog, LoadingSpinner
        ├── hooks/
        │   └── useAllocations.ts # Custom hook wrapping Redux
        ├── services/
        │   └── allocationService.ts  # API client functions
        ├── store/
        │   ├── index.ts
        │   ├── hooks.ts          # Typed useAppDispatch / useAppSelector
        │   └── slices/
        │       └── allocationsSlice.ts  # RTK slice + async thunks
        ├── types/
        │   └── allocation.ts
        └── utils/
            ├── calculations.ts   # Budget math + CSV export
            └── formatters.ts     # Currency + number formatting
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/allocations` | List all allocations |
| POST | `/allocations` | Create a new allocation |
| PUT | `/allocations/:id` | Update an allocation |
| DELETE | `/allocations/:id` | Delete an allocation |
| GET | `/health` | Health check |

## Setup & Running

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/KeithMuwanguzi/raising-the-village-allocations-dashboard.git
cd raising-the-village-allocations-dashboard
```

### 2. Install & Start the API

```bash
cd api
npm install
npm run dev
```

API runs at **http://localhost:3001**

### 3. Install & Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:3000**

> Both servers must be running simultaneously for the app to work.

### Environment Variables

The frontend reads `NEXT_PUBLIC_API_URL` from `frontend/.env.local` (pre-configured to `http://localhost:3001`). Override as needed for deployment.

### Production Build

```bash
# API
cd api && npm run build && npm start

# Frontend
cd frontend && npm run build && npm start
```

## Notes

- All data is stored **in-memory** in the API — data resets on server restart.
- The API accepts CORS requests from `http://localhost:3000` by default. Set `CORS_ORIGIN` to override.
- The seed data includes 4 villages across 3 clusters (Cluster A, B, C).
