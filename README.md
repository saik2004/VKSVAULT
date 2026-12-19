# VKS · Family Reserve

A private, family-first money tracker. It shows the combined balance across everyone's bank accounts in one place and keeps a full history of every credit and debit.

> **No live demo.** This app was built for my own family and holds real financial data, so the hosted version is private and its link is not shared. You can run your own copy in a few minutes with the steps below.

## Why this exists

Savings spread across several people's bank accounts are hard to see as one number. VKS gives a single "total family money" view, grouped by person and bank, and records every movement so you can see where the money goes.

## Features

- **One total** across all banks, shown in numbers and in words
- **Per-person dropdowns** with a card for each bank and its balance
- **Automatic bank logos** matched from the bank name (SBI, Indian Bank, City Union and more), with colored initials as a fallback
- **Credit and debit** from a popup, with spending categories and notes
- **Add banks and people** with an opening balance; duplicates are blocked, names are matched case-insensitively
- **History page** with person filters, day grouping, infinite scroll and total in / total out
- **Safe corrections**: delete a transaction and choose whether the bank balance changes
- **Delete a bank** with a long-press and a confirmation popup
- **Live status**: "Updated 2 min ago", based on the last real activity
- **Toast notifications** for every credit, debit and new bank
- **Dark and light themes**, responsive from phone to desktop
- **PIN-protected API** so only people with the family PIN can read or change data

## Screenshots

<table>
  <tr>
    <td><img src="https://github.com/user-attachments/assets/48f93aaf-8730-4f5d-8a76-d50f2dfc876f" alt="Screenshot 1" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/92d1497a-83be-41e9-9937-b31fa10c1bfc" alt="Screenshot 2" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/e18b2005-27a1-4244-aae6-3b15a1f0c1c1" alt="Screenshot 3" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/b2ddf6cd-3df7-4480-9063-25b9c2028c5e" alt="Screenshot 4" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/fc2e5a40-4cb1-4def-b44a-1be2adb53ff9" alt="Screenshot 5" width="100%"></td>
  </tr>
  <tr>
    <td><img src="https://github.com/user-attachments/assets/edfd0b09-c9a2-454c-b7fc-d56c33b97902" alt="Screenshot 6" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/d9ef67eb-7bfa-40e7-93e0-8ca244961066" alt="Screenshot 7" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/88adf49f-c9fb-48a9-8afe-1442505d4010" alt="Screenshot 8" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/9e2c14ef-8125-4052-a310-f6619818745a" alt="Screenshot 9" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/2254587c-910c-44c1-9e45-83911870bae8" alt="Screenshot 10" width="100%"></td>
  </tr>
  <tr>
    <td><img src="https://github.com/user-attachments/assets/474c858e-52a9-427a-ba33-a6c5c6012fac" alt="Screenshot 11" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/83552340-54e1-44aa-b659-19be5af1e339" alt="Screenshot 12" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/43ef30e7-4ef0-41f3-8505-67a939a2e1e8" alt="Screenshot 13" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/01325d5c-98f4-4e79-ba71-673d5414c476" alt="Screenshot 14" width="100%"></td>
    <td><img src="https://github.com/user-attachments/assets/ca47c15a-7d05-4ed0-8f14-93a1151c15cc" alt="Screenshot 15" width="100%"></td>
  </tr>
</table>


## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React (Vite), Tailwind CSS, React Router, Axios |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Hosting | Vercel (frontend and backend), MongoDB Atlas |

## Project structure

```
.
├── frontend/          React app (Vite)
│   └── src/
│       ├── pages/         Home, History
│       ├── components/    Modals, toasts, PIN screen, history rows
│       └── assets/banks/  Bank logo images (add your own)
└── server/            Express API
    ├── models/            Account, Transaction
    ├── controllers/
    ├── routes/
    └── middleware/        PIN check
```

## Getting started

### Prerequisites

- Node.js 18 or newer, and npm
- A MongoDB database: local MongoDB or a free MongoDB Atlas cluster
- Git

### 1. Clone

```bash
git clone https://github.com/saik2004/<repo-name>.git
cd <repo-name>
```

### 2. Backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/familytracker
PORT=5000
APP_PIN=123456
FRONTEND_URL=http://localhost:5173
```

Start it:

```bash
npm run dev
```

You should see `MongoDB connected` in the terminal.

### 3. Frontend

In a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start it:

```bash
npm run dev
```

Open `http://localhost:5173` and enter the PIN you set in `APP_PIN`.

### Using your own database (connection string)

Only `MONGO_URI` in `server/.env` needs to change.

- **Local MongoDB:** `mongodb://127.0.0.1:27017/familytracker`
- **MongoDB Atlas:** `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/familytracker?retryWrites=true&w=majority`

For Atlas, create a database user and allow your IP address under Network Access.

Restart the server after changing any `.env` file; environment variables are read only at startup.

### Bank logos

Logo images are not included, because bank logos are trademarks of their owners. To show logos, save images in `frontend/src/assets/banks/` using the file names listed in `frontend/src/banks.js` (for example `sbi.png`). To support another bank, add one line to the `BANKS` list there and drop in its image. Banks without an image show colored initials.

## Environment variables

| Where | Name | Purpose |
|---|---|---|
| server | `MONGO_URI` | MongoDB connection string |
| server | `APP_PIN` | Family PIN required by the API |
| server | `FRONTEND_URL` | Allowed frontend origin for CORS (no trailing slash) |
| server | `PORT` | Local port (default 5000) |
| frontend | `VITE_API_URL` | Base URL of the API, ending in `/api` |

Never commit `.env` files. Variables starting with `VITE_` are embedded in the public frontend build, so never put secrets in them.

## API overview

All routes live under `/api` and require the `x-app-pin` header.

| Method | Route | Description |
|---|---|---|
| GET | `/accounts` | All banks with calculated balances |
| POST | `/accounts` | Add a bank (owner, bankName, openingBalance) |
| DELETE | `/accounts/:id` | Delete a bank |
| GET | `/accounts/activity` | Time of the last credit, debit or new bank |
| POST | `/transactions` | Add a credit or debit |
| GET | `/transactions?owner=&page=` | History, 15 per page, with in/out totals |
| GET | `/transactions/:accountId` | History of one bank |
| DELETE | `/transactions/:id?adjust=true\|false` | Delete an entry, with or without changing the balance |

## Data model

- **Account:** `owner`, `bankName`, `openingBalance`
- **Transaction:** `account`, `type` (credit or debit), `amount`, `category`, `note`, `date`

Balances are calculated as the opening balance plus credits minus debits, so every number can be traced back to a transaction.

## Deploying to Vercel

Create two Vercel projects from the same repository.

1. **Backend:** root directory `server`, with `server/vercel.json` routing everything to `index.js`. Set `MONGO_URI`, `APP_PIN` and `FRONTEND_URL`.
2. **Frontend:** root directory `frontend`, with a rewrite to `/index.html` so refreshing `/history` works. Set `VITE_API_URL` to the backend URL ending in `/api` before the first build.
3. Put the frontend URL into the backend's `FRONTEND_URL` and redeploy the backend.

In MongoDB Atlas, allow network access from anywhere (`0.0.0.0/0`) since Vercel's IP addresses change.

## Security notes

- Access is protected by one shared PIN, not per-user accounts. It is designed for a small, trusted group such as a family, not for a public multi-user product.
- Use a random 6-digit PIN or longer, and change it if a device is lost.
- Keep the hosted app private, since it can show real balances.

## How it was built

This project was built quickly with AI assistance as a pair programmer. Every part was then reviewed, tested and debugged by hand, including edge cases such as duplicate banks, overdraft checks, and CORS and environment configuration, so that speed did not come at the cost of quality.

## Coming in the next version

- 📊 **Visual spending insights:** pie charts and graphs showing where the money goes, by category and month
- ⏳ **Savings runway:** how many months the savings will last at the current spending rate

## The problem it solves

Family savings rarely sit in one place. They are spread across several people's bank accounts, and money moves in and out all the time. Nobody has the full picture, so even simple questions are hard to answer:

- How much do we have in total, right now?
- Which account is the money actually in?
- Where did it go, and when?

| Before | With VKS |
|---|---|
| Balances scattered across banks and passbooks | One live total for the whole family |
| Checking each bank app separately | Every person and bank in a single screen |
| No record of why money was taken out | Every credit and debit logged with a category and note |
| Mistakes fixed by guesswork | Safe corrections, with the choice to keep or update the balance |
| Sharing finances over chat or paper | A private, PIN-protected app only the family can open |

The goal is simple: **everyone in the family can see the same numbers, and every rupee is accounted for.**

## Author

Built by **Saikumar** · [GitHub @saik2004](https://github.com/saik2004) · [Portfolio](https://portfolio-seven-alpha-20.vercel.app/)

Built for personal use. Feel free to fork it and learn from it.
