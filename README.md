# WorkSpace – Space Reservation SPA

## Description
A Single Page Application for managing workspace reservations within a company. Employees can book private offices, meeting rooms, coworking spaces, and auditoriums. Administrators can manage all reservations including approving or rejecting them.

## Technologies Used
- **Vite** – build tool and dev server
- **Vanilla JavaScript (ES Modules)** – no framework
- **TailwindCSS v4** – utility-first styling via `@tailwindcss/vite`
- **json-server** – simulated REST API
- **concurrently** – run Vite and json-server in parallel

## Installation

```bash
npm install
```

## Running the Project

```bash
npm run dev
```

This command starts both the Vite dev server (http://localhost:5173) and json-server (http://localhost:3001) concurrently.

## Running json-server only

```bash
npx json-server --watch db.json --port 3001
```

## Test Users

| Email | Password | Role |
|---|---|---|
| admin@test.com | A123456 | admin |
| user@test.com | A123456 | user |
| user2@test.com | A123456 | user |

## Project Structure

```
src/
├── api/
│   └── http.js              # Base fetch wrapper (GET, POST, PUT, PATCH, DELETE)
├── components/
│   ├── Sidebar.js           # Navigation sidebar with role-based links
│   └── ReservationCard.js   # Card component with action buttons
├── controllers/
│   ├── login.controller.js  # Login form logic
│   └── home.controller.js   # Reservation list loading
├── router/
│   └── router.js            # SPA router with History API + route guards
├── services/
│   └── reservation.service.js  # CRUD calls to /reservations
├── views/
│   ├── loginView.js
│   ├── homeView.js
│   ├── reservationsView.js  # Admin-only full reservation management
│   ├── newReservationView.js
│   └── notFound.js
├── utils.js                 # Session helpers (localStorage)
├── main.js                  # Entry point
└── style.css                # Tailwind import
```

## Role Permissions

### Admin
- View all reservations
- Approve / Reject pending reservations
- Cancel any reservation
- Delete any reservation
- Create new reservations
- Access `/reservations` admin panel

### User
- Create reservations
- View only their own reservations
- Cancel their own reservations
- Cannot access admin routes (redirected to `/home`)

## Technical Decisions

### Bugs fixed from base project
1. **`getReservation` → `getReservations`**: `reservation.service.js` exported `getReservation` (without 's') but `home.controller.js` imported `getReservations`. Fixed by aligning the export name.
2. **Logout didn't clear session**: `Sidebar.js` imported `removeSession` but never called it on logout. Fixed by calling `removeSession()` before `navigateTo("/")`.
3. **No route guards**: `router.js` imported `isAuthenticated` but never used it. Fixed by adding authentication and role checks before rendering views.
4. **SPA refresh = 404**: Vite's dev server didn't have `historyApiFallback: true`, causing a 404 on any direct URL access or page refresh. Fixed in `vite.config.js`.
5. **SPA links caused full reload**: The Sidebar `<a data-link>` tags navigated via `href` which triggers a full browser reload. Fixed by attaching `click` listeners that call `navigateTo()` instead.

### Architecture
- **Modular**: each concern (routing, API, services, views, components) lives in its own file.
- **No framework**: pure Vanilla JS with ES Modules.
- **Session persistence**: `localStorage` stores the logged-in user; session survives page refresh.
- **Route guards**: router checks `isAuthenticated()` before rendering any protected view; role-specific views check `isAdmin()` and redirect otherwise.
- **Business rules enforced client-side**: duplicate reservation detection, time validation, and status-based edit rules are enforced before API calls.
