# Auth App

A full-stack authentication application with **React** (frontend) and **Go** (backend). Users can register, sign in, access a protected main page, and log out. Sessions are managed with **HTTP-only cookies** for secure, XSS-resistant auth.

---

## Features

- **Registration** — Create an account with name, email, and password (bcrypt-hashed)
- **Sign in** — Login with email and password; server sets an HTTP-only session cookie
- **Protected route** — Main page shows the logged-in user’s name and is only accessible when authenticated
- **Logout** — Clears the session cookie and redirects to home
- **Session storage** — In-memory user and session stores (no database required for development)

---

## Tech Stack

| Layer    | Stack |
|----------|--------|
| Frontend | React 18, React Router, Vite |
| Backend  | Go 1.21, net/http |
| Auth     | HTTP-only cookies, bcrypt (passwords) |

---

## Prerequisites

- **Go** 1.21 or later — [golang.org](https://golang.org/dl/)
- **Node.js** 18+ and **npm** — [nodejs.org](https://nodejs.org/)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
```

### 2. Start the backend

In a terminal:

```bash
cd backend
go mod tidy
go run main.go
```

The API runs at **http://localhost:8080**.

### 3. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at **http://localhost:5173** (or the next free port). API requests are proxied to the backend.

### 4. Use the app

1. Open **http://localhost:5173** in your browser.
2. **Register** — Name, email, password → redirects to sign-in.
3. **Sign in** — Email and password → redirects to the main page.
4. **Main page** — Shows your name and a Logout button.
5. **Logout** — Clears the session and returns to the home page.

---

## Project Structure

```
.
├── backend/
│   ├── main.go      # Go API: register, login, logout, /me, reset
│   ├── go.mod
│   └── go.sum
├── frontend/
│   ├── src/
│   │   ├── AuthContext.jsx   # Auth state and API calls
│   │   ├── App.jsx           # Routes and protected/public routes
│   │   ├── Header.jsx        # Navigation (Home, Login, Register / Logout)
│   │   └── pages/
│   │       ├── Home.jsx
│   │       ├── Login.jsx
│   │       ├── Register.jsx
│   │       └── Main.jsx      # Protected page
│   ├── index.html
│   ├── package.json
│   └── vite.config.js        # Dev server + API proxy to backend
└── README.md
```

---

## API Reference

| Method | Endpoint        | Description |
|--------|-----------------|-------------|
| POST   | `/api/register` | Register (name, email, password) |
| POST   | `/api/login`    | Sign in; sets HTTP-only session cookie |
| POST   | `/api/logout`   | Clear session cookie |
| GET    | `/api/me`       | Current user (requires session cookie) |
| POST   | `/api/reset`    | Clear all users and sessions (dev only) |

All JSON request/response use `Content-Type: application/json`. The frontend sends credentials with every request so the session cookie is included.

---

## Build for production

**Backend**

```bash
cd backend
go build -o auth-server .
# Run: ./auth-server  (listens on :8080)
```

**Frontend**

```bash
cd frontend
npm run build
```

Output is in `frontend/dist`. Serve it with any static file server and point API requests to your backend URL (adjust Vite `base` and API base URL if needed).

---

## License

MIT
