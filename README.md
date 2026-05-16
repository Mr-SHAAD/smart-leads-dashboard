# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack and TypeScript.

## Tech Stack

- **Frontend:** React.js, TypeScript, TailwindCSS
- **Backend:** Node.js, Express.js, TypeScript
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + bcrypt
- **DevOps:** Docker, Docker Compose

## Features

- JWT Authentication (Register/Login)
- Role-Based Access Control (Admin / Sales)
- Leads CRUD — Create, Read, Update, Delete
- Advanced Filtering — Status, Source, Search
- Debounced Search
- Backend Pagination (10 per page)
- CSV Export
- Responsive UI with loading and empty states

## Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)

### Local Development

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Fill in your MONGODB_URI and JWT_SECRET
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

### Docker Setup
```bash
cp backend/.env.example backend/.env
# Fill in your values
docker-compose up --build
```

## API Documentation

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### Leads
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/leads | Get all leads (with filters) |
| POST | /api/leads | Create lead |
| PUT | /api/leads/:id | Update lead |
| DELETE | /api/leads/:id | Delete lead (admin only) |
| GET | /api/leads/export | Export CSV |

### Query Parameters for GET /api/leads
- `search` — search by name or email
- `status` — New, Contacted, Qualified, Lost
- `source` — Website, Instagram, Referral
- `sort` — latest, oldest
- `page` — page number (default: 1)
- `limit` — records per page (default: 10)

## Environment Variables

```env
PORT=8000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret
JWT_EXPIRES_IN=7d
```
