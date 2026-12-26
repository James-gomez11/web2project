# CarePoint Clinic — Frontend

A responsive React + Vite frontend starter for a Clinic Appointment Management System.
It includes public pages, patient/user pages, admin pages, role-aware navigation, mock data,
and a small local-storage demo so the UI can be explored before the MERN backend is connected.

## Requirements
- Node.js 18+
- npm

## Run locally
```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Demo accounts
The starter has demo-only login behavior:
- User: `user@carepoint.test` (any password)
- Admin: `admin@carepoint.test` (any password)

You can also register a new demo user. Demo authentication is stored in localStorage.
**This is not production authentication.** Replace it with your Express API, JWT handling,
server-side authorization, and secure cookie/token strategy before deployment.

## Main routes
- `/` — Home
- `/about` — About the clinic
- `/services` — Services
- `/doctors` — Doctors directory
- `/contact` — Contact
- `/login`, `/register` — Authentication
- `/dashboard` — User dashboard
- `/book-appointment` — Appointment form
- `/my-appointments` — User appointment list
- `/admin` — Admin dashboard
- `/admin/doctors` — Manage doctors
- `/admin/appointments` — Manage appointments
- `/admin/users` — Manage users

## Connect the MERN backend
1. Create your Express API and MongoDB/Mongoose models.
2. Set `VITE_API_URL` in a `.env` file.
3. Replace the demo functions in `src/services/api.js` with `fetch` or Axios calls.
4. Implement real JWT authentication and role checks on the backend.
5. Never rely on frontend route guards as the only security layer.

## Project structure
```text
src/
  components/       Shared UI components
  context/          Authentication and app state
  data/             Demo content
  layouts/          Public and dashboard layouts
  pages/            Public, user and admin pages
  routes/           Protected route component
  services/         API integration layer
  styles/           Global styling
```
