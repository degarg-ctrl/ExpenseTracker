# PROJECT_RULES.md — Expense Tracker
**Project:** SpendSense — MERN Expense Tracker  
**Type:** React Native (Expo SDK 54) + Node.js/Express + MongoDB  
**Version:** 1.0 | **Last Updated:** 2026-05-23  
**Extends:** AGENT_RULES.md (must be loaded alongside this file)

> This file contains ONLY rules specific to SpendSense.  
> Do not duplicate anything already in AGENT_RULES.md.  
> The agent must follow both files simultaneously.

---

## 1. PROJECT OVERVIEW

**What it is:** A mobile expense tracker with category-based logging, monthly bar charts, and offline-first sync.  
**Who uses it:** Single user — personal finance app, no auth required.  
**Core problem it solves:** Demonstrate full MERN stack with data visualization, offline-first architecture, and clean UI for an internship portfolio.

---

## 2. TECH STACK

| Layer | Technology | Version | Notes |
|---|---|---|---|
| Mobile frontend | React Native (Expo managed) | SDK 54 / RN 0.81 | No bare workflow |
| Backend | Node.js + Express | 18.x / 4.x | REST only |
| Database | MongoDB Atlas | Free tier | Via Mongoose ODM |
| State | Zustand | ^5.0.0 | Single expenses store |
| Navigation | React Navigation | v7 | Bottom tabs + stack |
| Charts | Victory Native | ^41.x | Bar chart + pie chart |
| HTTP client | Axios | ^1.x | Single instance in api/client.js |
| Token / offline | AsyncStorage | 2.2.0 | EXACT version — 3.x breaks SDK 54 |
| Date formatting | date-fns | ^4.x | No moment.js |
| Icons | @expo/vector-icons (Feather) | ^14.x | No other icon sets |

**Hard constraints:**
- No class components. Hooks only.
- No inline styles. `StyleSheet.create()` only.
- No `fetch()` anywhere. All HTTP through `src/api/client.js`.
- No auth — this app has no login. Single shared data store.
- AsyncStorage version MUST be `2.2.0`. Do not upgrade to 3.x.
- No additional libraries without explicit user approval.
- Expo managed workflow only — do NOT eject.

---

## 3. PROJECT STRUCTURE

```
ExpenseTracker/
├── PROJECT_RULES.md
├── AGENT_RULES.md
├── App.js                        ← Entry point, renders AppNavigator only
├── app.json
├── babel.config.js
├── package.json                  ← Frontend deps
│
├── backend/
│   ├── server.js                 ← Express entry, middleware, routes, DB connect, listen
│   ├── .env                      ← MONGO_URI, PORT (never commit)
│   ├── .env.example              ← Committed placeholder
│   ├── package.json              ← Backend deps
│   ├── models/
│   │   └── Expense.js            ← amount, category, note, date, createdAt
│   ├── routes/
│   │   └── expenses.js           ← GET /api/expenses, POST /api/expenses, DELETE /api/expenses/:id
│   └── utils/
│       └── validateExpense.js    ← Input validation helper
│
└── src/
    ├── api/
    │   └── client.js             ← Axios instance with base URL
    ├── store/
    │   └── expenseStore.js       ← { expenses, loading, error, fetchExpenses(), addExpense(), deleteExpense() }
    ├── hooks/
    │   └── useOfflineSync.js     ← Queue to AsyncStorage, flush on reconnect
    ├── navigation/
    │   └── AppNavigator.js       ← Bottom tabs: Dashboard / Add / History
    ├── constants/
    │   ├── categories.js         ← CATEGORIES array with id, label, color, icon
    │   └── colors.js             ← App color palette
    ├── utils/
    │   └── formatters.js         ← formatCurrency(), formatDate(), groupByMonth()
    ├── screens/
    │   ├── DashboardScreen.js    ← Summary cards + monthly bar chart
    │   ├── AddExpenseScreen.js   ← Form: amount, category, note, date
    │   └── HistoryScreen.js      ← Full list with month filter
    └── components/
        ├── ExpenseCard.js        ← Single expense row with delete
        ├── CategoryPicker.js     ← Grid of category pills
        ├── MonthlyChart.js       ← Victory Native bar chart (last 6 months)
        ├── SummaryCards.js       ← Today / This month / Top category
        └── ui/
            ├── SkeletonCard.js   ← Animated loading placeholder
            └── EmptyState.js     ← Empty list illustration + message
```

**Placement rules:**
- All HTTP calls → `src/api/client.js` only.
- All data transformations → `src/utils/formatters.js`.
- All category/color constants → `src/constants/`. Never hardcode in components.
- Offline queue logic → `src/hooks/useOfflineSync.js` only.
- Screens orchestrate — they call store actions and render components. No logic in JSX.

---

## 4. DOMAIN RULES

### 4.1 Expense Model Rules
Valid categories (enforce both on backend and frontend):
```
food | transport | shopping | health | bills | entertainment | travel | other
```
- `amount` — required, positive number, max 2 decimal places. Never negative.
- `category` — required, must be one of the 8 values above.
- `note` — optional string, max 200 chars.
- `date` — required ISO date string. Defaults to today if not provided.
- `createdAt` — auto-set by Mongoose timestamps. Never sent by client.

### 4.2 Category Color Map
| Category | Color |
|---|---|
| food | #F0997B (coral) |
| transport | #85B7EB (blue) |
| shopping | #ED93B1 (pink) |
| health | #5DCAA5 (teal) |
| bills | #FAC775 (amber) |
| entertainment | #AFA9EC (purple) |
| travel | #97C459 (green) |
| other | #B4B2A9 (gray) |

### 4.3 Offline-First Rules
- On `addExpense()`: write to AsyncStorage queue first, then attempt API call.
- On API success: remove from queue.
- On API failure: leave in queue, retry on next `fetchExpenses()` call.
- Queue key: `@spendsense_offline_queue`
- Never show stale data — always merge AsyncStorage + API response.

### 4.4 Chart Rules
- Bar chart shows last 6 calendar months, including current month.
- X-axis: abbreviated month name (Jan, Feb, ...).
- Y-axis: total spend per month in rupees (₹).
- Empty months show as 0 bar, not missing.
- Use `groupByMonth()` from `utils/formatters.js` to prepare chart data.

---

## 5. FEATURE SCOPE

### In scope
- [ ] Add expense: amount, category, note, date
- [ ] List all expenses (most recent first)
- [ ] Delete expense (with confirmation)
- [ ] Monthly bar chart (last 6 months) — Victory Native
- [ ] Summary cards: today's spend, this month's spend, top category
- [ ] Filter history by month (dropdown or pill selector)
- [ ] Offline queue: save locally when API unreachable, sync on reconnect
- [ ] Skeleton loaders while fetching
- [ ] Empty state when no expenses

### Out of scope
- User authentication / login
- Edit expense (delete + re-add is acceptable)
- Budget limits / alerts
- Export to CSV or PDF
- Search / text filter
- Recurring expenses
- Multiple currencies (INR / ₹ only)
- Pie / donut chart (bar chart is sufficient)

---

## 6. ENVIRONMENT & SETUP

```bash
# Backend
cd backend
npm install
cp .env.example .env    # fill in MONGO_URI and PORT
node server.js          # or: npx nodemon server.js

# Frontend (from project root)
npm install
npx expo start
```

**Backend `.env`:**
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/spendsense
PORT=5000
```

**Frontend API URL:**  
Set in `src/api/client.js`. Use machine's local IP (not `localhost`) when testing on physical device via Expo Go.

---

## 7. KNOWN DECISIONS

| Decision | Choice | Reason |
|---|---|---|
| No auth | Single user, no login | Keeps scope focused; portfolio shows data viz + offline skills instead |
| AsyncStorage 2.2.0 | Pinned exact version | 3.x incompatible with SDK 54 — confirmed from Expo issue #43757 |
| React Navigation v7 | Latest for SDK 54 | v6 has peer dep warnings with RN 0.81 |
| Victory Native | Charts library | Most stable RN chart lib; works with New Architecture |
| date-fns v4 | Date formatting | Smaller bundle than moment.js, tree-shakeable |
| INR / ₹ only | Single currency | Avoids locale complexity; internship project scope |
| Zustand v5 | State management | v5 is the stable release for React 19 |

---

## 8. CURRENT SESSION GOAL

**Active goal:** Build the Express backend — server.js, Expense model, GET/POST/DELETE routes.  
**Exit condition:** All three endpoints respond correctly when tested with curl or Postman: GET returns array, POST creates and returns expense, DELETE removes it.  
**Files expected to change:**
- `backend/server.js` (create)
- `backend/models/Expense.js` (create)
- `backend/routes/expenses.js` (create)
- `backend/utils/validateExpense.js` (create)
- `backend/.env.example` (create)
- `backend/package.json` (create)
- `docs/CHANGELOG.md` (update)

---
