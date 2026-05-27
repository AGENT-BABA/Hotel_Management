# HotelHub Deployment Guide

This project is now a full-stack resume project:

- React + Vite frontend
- Express API deployed as Vercel serverless functions
- MongoDB Atlas free-tier database
- JWT authentication with user/admin roles

## 1. MongoDB Atlas Setup

1. Create a free MongoDB Atlas account.
2. Create a free M0 cluster.
3. Create a database user:
   - Username: your choice
   - Password: strong password
4. Network Access:
   - For easiest Vercel deployment, allow `0.0.0.0/0`.
   - For stricter production, use Vercel's current outbound IP options.
5. Copy the connection string and replace `<password>`.

Example:

```env
MONGODB_URI=mongodb+srv://hotelhub_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/hotelhub?retryWrites=true&w=majority
```

## 2. Vercel Environment Variables

In Vercel, open your project:

`Settings -> Environment Variables`

Add these:

```env
MONGODB_URI=your MongoDB Atlas connection string
JWT_SECRET=a long random secret, at least 32 characters
ADMIN_EMAIL=admin@hotel.com
ADMIN_PASSWORD=admin123
FRONTEND_URL=https://your-vercel-project.vercel.app
```

Do not commit your real `.env` file.

## 3. Deploy To Vercel

Push the project to GitHub, then import it in Vercel.

Vercel settings:

```txt
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

The included `vercel.json` routes:

- `/api/*` to the Express backend
- all other routes to the React app

## 4. Local Development

Create `.env` from `.env.example`, then set your real values.

Terminal 1:

```bash
npm run dev:api
```

Terminal 2:

```bash
npm run dev
```

Open:

```txt
http://localhost:5173
```

## 5. Seeded Accounts

The backend automatically creates an admin account from:

```env
ADMIN_EMAIL
ADMIN_PASSWORD
```

Default:

```txt
Email: admin@hotel.com
Password: admin123
```

It also seeds starter rooms if your database has no rooms.

## 6. Resume Bullets

You can describe this as:

- Built a full-stack hotel booking platform with React, Express, MongoDB Atlas, and Vercel.
- Implemented JWT authentication with role-based admin/user access.
- Created admin dashboard for bookings, rooms, occupancy metrics, and revenue tracking.
- Built room browsing, booking creation, booking history, and MongoDB-backed API routes.
- Deployed a Vite frontend and Express serverless API through Vercel rewrites.
