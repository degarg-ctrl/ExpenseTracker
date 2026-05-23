# 💸 SpendSense

**Know where it goes.** A sleek, dark-themed expense tracker built with React Native (Expo) and a Node.js + MongoDB backend.

---

## ✨ Features

- **Dashboard** — At-a-glance summary cards (today, this week, this month) with a monthly bar chart
- **Quick Add** — Log expenses with amount, title, category, and notes in seconds
- **History** — Browse all expenses sorted by date with swipe-to-delete
- **Categories** — 8 built-in categories: Food, Transport, Shopping, Health, Bills, Fun, Travel, Other
- **Offline Sync** — Queues expenses locally when offline and syncs when back online
- **Pull to Refresh** — Real-time data refresh on the dashboard
- **Dark UI** — Minimal, modern dark theme with teal accents

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Mobile App | React Native (Expo SDK 54) |
| Navigation | React Navigation (Bottom Tabs) |
| State | Zustand |
| Charts | react-native-gifted-charts |
| HTTP Client | Axios |
| Backend | Express.js |
| Database | MongoDB (Mongoose) |
| Offline Storage | AsyncStorage |

---

## 📁 Project Structure

```
ExpenseTracker/
├── App.js                    # App entry point
├── app.json                  # Expo configuration
├── babel.config.js           # Babel presets
├── metro.config.js           # Metro bundler config
├── package.json
├── start.bat                 # Full clean restart script
├── quickstart.bat            # Quick launch script
│
├── backend/                  # Express.js API server
│   ├── server.js             # Entry point, DB connection
│   ├── routes/expenses.js    # CRUD endpoints
│   ├── models/Expense.js     # Mongoose schema
│   ├── utils/                # Input validation
│   ├── .env.example          # Environment template
│   └── package.json
│
├── src/
│   ├── api/client.js         # Axios instance + API methods
│   ├── components/           # Reusable UI components
│   │   ├── ExpenseCard.js
│   │   ├── CategoryPicker.js
│   │   ├── SummaryCards.js
│   │   ├── MonthlyChart.js
│   │   └── ui/               # Generic UI (skeletons, empty states)
│   ├── constants/            # Colors, categories
│   ├── hooks/                # useOfflineSync
│   ├── navigation/           # Bottom tab navigator
│   ├── screens/              # Dashboard, AddExpense, History
│   ├── store/                # Zustand expense store
│   └── utils/                # Formatters
│
└── docs/
    └── CHANGELOG.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended, v20 LTS ideal)
- [Expo Go](https://expo.dev/go) app on your phone
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (free tier works)

### 1. Clone the repo

```bash
git clone https://github.com/<your-username>/spendsense.git
cd spendsense
```

### 2. Set up the backend

```bash
cd backend
cp .env.example .env
# Edit .env and add your MongoDB connection string
npm install
node server.js
```

You should see:
```
[DB] Connected to MongoDB
[Server] Running on http://localhost:5000
```

### 3. Set up the mobile app

Open a **new terminal** in the project root:

```bash
npm install
npx expo start --clear
```

Scan the QR code with Expo Go on your phone.

### 4. Connect app to backend

Edit `src/api/client.js` and set `BASE_URL` to your machine's local IP:

```js
const BASE_URL = 'http://<YOUR_LOCAL_IP>:5000';
```

> **Tip:** Find your IP with `ipconfig` (Windows) or `ifconfig` (Mac/Linux). Do NOT use `localhost` — your phone can't reach it.

---

## ⚡ Quick Scripts

| Script | What it does |
|---|---|
| `start.bat` | Full clean restart — wipes `node_modules`, reinstalls, patches, starts backend + Expo |
| `quickstart.bat` | Quick launch — starts backend + Expo (no reinstall) |

Double-click either `.bat` file, or run from terminal:

```powershell
.\quickstart.bat    # day-to-day
.\start.bat         # after pulling changes or fixing deps
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/expenses` | Fetch all expenses (sorted newest first) |
| `POST` | `/api/expenses` | Create a new expense |
| `DELETE` | `/api/expenses/:id` | Delete an expense by ID |
| `GET` | `/api/health` | Server health check |

### Request body (POST)

```json
{
  "title": "Coffee",
  "amount": 4.50,
  "category": "food",
  "notes": "Morning latte"
}
```

### Response envelope

```json
{ "data": [ ... ], "error": null }
{ "data": null, "error": "Validation message" }
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `bg` | `#0F0F0F` | App background |
| `surface` | `#1A1A1A` | Cards, tab bar |
| `accent` | `#5DCAA5` | Buttons, highlights |
| `text` | `#F0EDE8` | Primary text |
| `muted` | `#888580` | Secondary text |

---

## ⚠️ Known Issues

- **Node.js v24:** The `URL` object's `protocol` property is read-only in Hermes, causing a crash in `expo-asset`. The `start.bat` script auto-patches this. Alternatively, use **Node.js v20 LTS**.
- **`start.bat` patch:** The expo-asset fix lives in `node_modules` and is wiped on every `npm install`. Consider using [patch-package](https://www.npmjs.com/package/patch-package) for a permanent fix.

---

## 📄 License

This project is for personal use. Feel free to fork and adapt.
