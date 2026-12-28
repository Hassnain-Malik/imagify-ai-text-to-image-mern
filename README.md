# Imagify - AI Text to Image Generator (MERN Stack)

A full stack text-to-image SaaS web application built with **MongoDB, Express, React and Node.js**.
Users can create an account, log in, and see their credit balance. The interface follows the
"Imagify" design from the GreatStack tutorial.

**Student:** Muhammad Hassnain
**Registration Number:** BSE241003
**University:** Capital University of Science & Technology (CUST), Islamabad
**Tutorial followed:** https://youtu.be/DSGFZb8KiO8 (GreatStack - Text to Image Generator AI SaaS App, MERN Project)

## Features built so far (first part of the tutorial)

- Responsive landing page: Navbar, Header (hero), How it works (Steps), Description, Customer testimonials, Generate button, Footer
- Pricing page (Basic, Advanced, Business plans)
- Result page with prompt input, loading bar, Generate Another and Download buttons (image generation is simulated for now)
- Login / Sign up popup connected to the backend
- User registration and login with **JWT** authentication and **bcrypt** password hashing
- User credit balance (every new user gets 5 free credits) shown in the Navbar
- Protected API route using an auth middleware
- Toast notifications for success and error messages

**Not included yet (later parts of the tutorial):** AI image generation with the ClipDrop API and the online payment gateway for buying credits.

## Tech stack

| Part | Technologies |
|------|--------------|
| Frontend | React 18 (Vite), Tailwind CSS 3, React Router, Framer Motion, Axios, React-Toastify |
| Backend | Node.js, Express, Mongoose, JSON Web Token, bcryptjs, CORS, dotenv |
| Database | MongoDB (Atlas or local) |

## Project structure

```
imagify-ai-text-to-image-mern/
├── client/                  React frontend
│   ├── public/
│   └── src/
│       ├── assets/          images, icons and assets.js
│       ├── components/      Navbar, Header, Steps, Description, Testimonials, GenerateBtn, Footer, Login
│       ├── context/         AppContext.jsx (user, token, credits)
│       ├── pages/           Home, Result, BuyCredit
│       ├── App.jsx
│       └── main.jsx
└── server/                  Express backend
    ├── config/mongodb.js
    ├── controllers/userController.js
    ├── middlewares/auth.js
    ├── models/userModel.js
    ├── routes/userRoutes.js
    └── server.js
```

## Setup and run (Windows / VS Code)

You need **Node.js (LTS)**, **Git** and a **MongoDB** database (free MongoDB Atlas cluster, or local MongoDB).

### 1. Backend

```bash
cd server
copy .env.example .env
npm install
npm run server
```

Open `server/.env` and fill in:

```
PORT=4000
MONGODB_URI=your MongoDB connection string
JWT_SECRET=any long random text
```

When it works the terminal shows `Database Connected` and `Server running on port 4000`.
Opening http://localhost:4000 shows `API Working`.

### 2. Frontend (open a second terminal)

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 in the browser.

## API endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/user/register` | Create an account (`name`, `email`, `password`) | No |
| POST | `/api/user/login` | Log in (`email`, `password`) | No |
| GET | `/api/user/credits` | Get the user's name and credit balance | `token` header |

## Author

Muhammad Hassnain | BSE241003 | CUST Islamabad
