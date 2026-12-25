# CarePoint Clinic Appointment System — Backend

Express.js + MongoDB REST API for the React frontend supplied with the CarePoint clinic appointment project.

## Requirements

- Node.js 18 or newer
- npm
- A MongoDB Atlas database
- The matching React frontend

## 1. Install

Open a terminal in this `backend` folder:

```bash
npm install
```

## 2. Configure environment variables

Copy `.env.example` to a new file named `.env`.

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Edit `.env`:
- Set `MONGODB_URI` to your MongoDB Atlas connection string. Include the database name `carepoint`.
- Set `JWT_SECRET` to a long, random secret (at least 32 characters).
- Set a strong `ADMIN_PASSWORD` (at least 12 characters).
- Keep `CLIENT_URL=http://localhost:5173` while running the Vite frontend locally.

Never commit `.env` or share its values.

## 3. Create the first administrator

After MongoDB Atlas is configured and the `.env` file is ready:

```bash
npm run seed:admin
```

This creates the admin account from `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`. It does not create an admin account through public registration. Public registration always creates a normal `user`.

Optional: add the four sample doctors used by the frontend:

```bash
npm run seed:doctors
```

## 4. Start the API

```bash
npm run dev
```

Check:

- `http://localhost:5000/api/health`

Expected response:

```json
{ "success": true, "message": "CarePoint API is healthy." }
```

## API overview

All responses are JSON. Protected routes require:

`Authorization: Bearer YOUR_JWT_TOKEN`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a patient |
| POST | `/api/auth/login` | Public | Sign in |
| GET | `/api/users/me` | Signed-in | Current profile |
| PATCH | `/api/users/me` | Signed-in | Update own name/phone |
| GET | `/api/users` | Admin | List/search users (`?page=1&limit=10&search=...`) |
| PATCH | `/api/users/:id/status` | Admin | Activate/deactivate a user |
| GET | `/api/doctors` | Public | List active doctors (`?search=...`) |
| GET | `/api/doctors/:id` | Public | Doctor details |
| POST | `/api/doctors` | Admin | Create doctor |
| PATCH | `/api/doctors/:id` | Admin | Update doctor |
| DELETE | `/api/doctors/:id` | Admin | Soft-delete doctor |
| GET | `/api/appointments` | Signed-in | Patient's appointments; admins see all (`?page=1&limit=10&status=Pending`) |
| POST | `/api/appointments` | Signed-in | Book appointment |
| GET | `/api/appointments/:id` | Owner or admin | Appointment details |
| PATCH | `/api/appointments/:id/cancel` | Owner or admin | Cancel appointment |
| PATCH | `/api/appointments/:id/status` | Admin | Confirm, cancel, or complete |
| DELETE | `/api/appointments/:id` | Admin | Permanently delete appointment |

### Example register request

```json
{
  "name": "Awa Ceesay",
  "email": "awa@example.com",
  "password": "A_Strong_Password_123"
}
```

### Example login response

```json
{
  "success": true,
  "message": "Signed in successfully.",
  "user": {
    "_id": "USER_ID",
    "name": "Awa Ceesay",
    "email": "awa@example.com",
    "role": "user"
  },
  "token": "JWT_TOKEN"
}
```

### Example appointment request

The `doctor` field must be the MongoDB doctor `_id`, not the doctor's display name.

```json
{
  "doctor": "DOCTOR_MONGODB_ID",
  "service": "General Consultation",
  "date": "2027-01-15",
  "time": "09:30",
  "reason": "Routine checkup"
}
```

## Frontend integration notes

The existing frontend currently uses demo state and does not yet call the backend. Its API base URL is already configured in `src/services/api.js` as:

`http://localhost:5000/api`

The frontend still needs to be updated to:
1. Call `/auth/register` and `/auth/login`.
2. Save the returned JWT and send it as a Bearer token for protected API calls.
3. Load doctors from `/doctors` and use each doctor's `_id` in booking forms.
4. Load/create/update appointments through `/appointments`.
5. Replace demo context state with API-backed state.

The frontend's current doctor/appointment examples use names and numeric demo IDs. Real API records use MongoDB ObjectIds and populated doctor/patient objects. Map those values in the frontend rather than relying on the demo IDs.

## Important security notes

- Public signup cannot choose the `admin` role.
- Passwords are hashed with bcrypt before storage.
- Protected endpoints verify JWTs and enforce roles on the server.
- Patients can only read or cancel their own appointments.
- Doctor deletion is a soft delete so historical appointment references remain.
- Appointment creation checks that the doctor is active, the date/time is in the future, and that the doctor has no pending/confirmed appointment at that exact slot.
- This is a student project starter, not a certified clinical/medical records platform. Do not store sensitive medical records or deploy real patient data without a proper security, privacy, and compliance review.

## Project structure

```text
backend/
├── scripts/
│   ├── createAdmin.js
│   └── seedDoctors.js
├── src/
│   ├── app.js
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
├── .env.example
├── .gitignore
├── package.json
└── server.js
```
