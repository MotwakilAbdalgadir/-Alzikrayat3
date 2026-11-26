# Alzikrayat — MERN Edition

A full-stack photo-sharing application built with MongoDB, Express.js, React (Vite) and Node.js.
Users can register, log in, upload photos, browse a responsive gallery (grid/list), view photo
details, comment on photos, and delete their own photos.

## Project structure

```
alzikrayat/
├── server/                 # Express REST API
│   ├── models/             # User.js, Photo.js, Comment.js (Mongoose schemas)
│   ├── routes/             # authRoutes.js, photoRoutes.js, commentRoutes.js
│   ├── controllers/        # authController.js, photoController.js, commentController.js
│   ├── middleware/         # validation.js (Joi), errorHandler.js, auth.js, upload.js (multer)
│   ├── uploads/            # stored image files
│   ├── .env.example
│   └── server.js
└── client/                 # React + Vite frontend
    ├── src/
    │   ├── components/     # Navbar, PhotoCard, CommentForm, LoginForm, RegisterForm
    │   ├── pages/          # Home, Gallery, PhotoDetail, LoginRegister, AddPhoto
    │   ├── context/        # AuthContext (logged-in user state)
    │   ├── App.jsx         # React Router configuration
    │   └── main.jsx
    ├── index.html
    └── vite.config.js      # dev proxy to the Express API
```

## Prerequisites

- Node.js 18+
- A MongoDB instance: local (`mongodb://127.0.0.1:27017/alzikrayat`) or a free MongoDB Atlas cluster

## Setup & run locally

### 1. Server

```bash
cd server
npm install
cp .env.example .env      # then edit .env
npm run dev               # or: npm start
```

Environment variables (`server/.env`, never commit it):

| Variable        | Description                                            |
| --------------- | ------------------------------------------------------ |
| `PORT`          | API port (default `5000`)                              |
| `MONGODB_URI`   | MongoDB connection string (local or Atlas)             |
| `CLIENT_ORIGIN` | Optional. Allowed CORS origin for a deployed client    |

### 2. Client

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` and `/uploads` to `http://localhost:5000`.

For a production build: `npm run build` (output in `client/dist`).

## REST API

| Method | Endpoint                      | Auth | Description                                   |
| ------ | ----------------------------- | ---- | --------------------------------------------- |
| POST   | `/api/auth/register`          | no   | Validate, hash password (bcrypt), create user |
| POST   | `/api/auth/login`             | no   | Compare bcrypt hash, return public profile    |
| GET    | `/api/photos`                 | no   | List photos (newest first)                    |
| GET    | `/api/photos/:id`             | no   | Photo details                                 |
| POST   | `/api/photos`                 | yes  | Upload photo (multipart: `image`, `title`, `description`) |
| DELETE | `/api/photos/:id`             | yes  | Delete photo (owner only → 403 otherwise)     |
| GET    | `/api/photos/:id/comments`    | no   | Comments of a photo                           |
| POST   | `/api/photos/:id/comments`    | yes  | Add a comment                                 |

Status codes used: 200, 201, 400 (validation), 401 (not logged in / bad credentials),
403 (not the owner), 404, 409 (duplicate email), 500.

### Authentication note

As required by the Project 3 spec, authentication is basic (no JWT). After login the client keeps
the user's public profile in React state and `localStorage`, and sends the user id in the
`x-user-id` header on write requests. The server checks that this user exists in MongoDB and
enforces photo ownership on delete. This header is not a secure token, so a real deployment
should use JWT (the optional Bonus Project 4).

## Security basics

- Passwords hashed with bcrypt (10 salt rounds); the hash is never returned by the API
- Secrets in `.env` (excluded via `.gitignore`)
- Server-side input validation with Joi; Mongoose schema validation
- Uploads restricted to image types, max 5MB, with random file names

## Submission checklist mapping

- Mongoose schemas with validation and references: `server/models`
- Owner-only delete (record + file): `server/controllers/photoController.js`
- Detail view with `useParams` and comments: `client/src/pages/PhotoDetail.jsx`
- Comments update without page reload: local state update after POST
- Responsive gallery with grid/list toggle: `client/src/pages/Gallery.jsx`, `client/src/index.css`
