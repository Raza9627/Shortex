# 🔗 Shortex — Modern URL Shortener

> A full-stack URL shortening platform built with the MERN stack, featuring authentication, link management, expiration, click tracking, analytics, password recovery, and a responsive dashboard.

**Live Demo:** [Shortex](https://shortex.vercel.app)

---

## ✨ Overview

Shortex is a full-stack URL shortener that allows users to transform long URLs into clean, shareable links and manage them from a personal dashboard.

Unlike a basic URL shortener, Shortex includes **custom aliases, downloadable QR codes, user authentication, link ownership, link activation/deactivation, expiration, total and unique visitor click tracking, interactive 7D/30D analytics, API rate limiting, security headers, password recovery, and a responsive interface**.

---

## 🚀 Features

### 🔗 URL Management

- Generate unique 6-character short codes or create **custom aliases** (`3–30` alphanumeric, `-`, `_` characters) with reserved-route protection and collision checks (`409 Conflict`)
- Convert long URLs into short links and redirect users to the original URL (with SPA fallback handoff to the backend redirect handler)
- Validate submitted URLs (`HTTP` and `HTTPS` only)
- Prevent expired or disabled links from being accessed
- Enable, disable, search/filter, and delete links from the dashboard
- Copy short URLs with one click or generate & download **QR codes** as PNG images (`<shortCode>-qr.png`)
- Associate every URL with its authenticated owner

### 📊 Analytics

- Total URLs, active URLs, and disabled URLs
- Total clicks and **unique clicks** (hashed visitor deduplication)
- Today's clicks and yesterday's clicks
- Last 7 days' clicks and last 30 days' clicks
- This month's URLs, last month's URLs, and monthly growth metrics
- Per-link click history and top-performing links breakdown
- Interactive **7D / 30D** click bar chart with automatic background & focus refresh
  
### 🔐 Authentication & Security

- User registration and login with `bcryptjs` password hashing
- JWT-based authentication and protected API routes
- User-specific URL isolation and profile management
- Password change with password-reuse prevention
- Forgot-password flow with cryptographically generated, SHA-256 hashed reset tokens expiring after **15 minutes**
- Security headers via `helmet`, request rate limiting via `express-rate-limit`, `trust proxy` support, and restricted CORS origins
- Logout functionality

### 📱 User Experience

- Responsive dashboard across desktop and mobile devices
- Instant QR modal and PNG export from both newly created links and the Recent Links table
- Toast notifications, loading states, and password visibility controls
- Dedicated blog page, terms & privacy pages, and custom favicon
---

## 🛠️ Tech Stack

### Frontend

* **React**
* **React Router**
* **Axios**
* **Tailwind CSS**
* **Lucide React**
* **React Toastify**
* **Vite**

### Backend

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **JWT**
- **bcryptjs**
- **Helmet**
- **express-rate-limit**
- **Nodemailer**
- **Crypto**
- **CORS**

### Deployment

* **Vercel** — Frontend
* **Vercel** — Backend
* **MongoDB Atlas** — Database

---

## 🏗️ Architecture

```text
                    ┌─────────────────────┐
                    │      Browser        │
                    │   React Frontend    │
                    └──────────┬──────────┘
                               │
                               │ HTTPS / Axios
                               ▼
                    ┌─────────────────────┐
                    │   Express Backend   │
                    │      REST API       │
                    └──────────┬──────────┘
                               │
                ┌──────────────┴──────────────┐
                │                             │
                ▼                             ▼
       ┌─────────────────┐          ┌─────────────────┐
       │   MongoDB Atlas │          │   Nodemailer    │
       │    Database     │          │  Email Service  │
       └─────────────────┘          └─────────────────┘
```

---

## 📁 Project Structure

```text
Shortex/
│
├── backend/
│   │
│   ├── config/
│   │   ├── db.js
│   │   └── email.js
│   │
│   ├── controllers/
│   │   ├── authControllers.js
│   │   ├── shortUrl.js
│   │   └── urlControllers.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── userModel.js
│   │   └── urlModel.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── shortUrlRoute.js
│   │   └── urlRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Blog.jsx
│   │   │   ├── ChangePassword.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Homepage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Privacy.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ResetPassword.jsx
│   │   │   └── Terms.jsx
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## 🔐 Authentication Flow

Shortex uses **JWT authentication** to protect user-specific resources.

```text
Register
   │
   ▼
Password hashed with bcrypt
   │
   ▼
User stored in MongoDB
   │
   ▼
Login
   │
   ▼
Credentials verified
   │
   ▼
JWT generated
   │
   ▼
Token stored on client
   │
   ▼
Authorization: Bearer <token>
   │
   ▼
Authentication middleware
   │
   ▼
Protected API route
```

The authentication middleware verifies the JWT and attaches the authenticated user's ID to the request:

```text
req.userId
```

This allows URL operations and profile operations to be scoped to the currently authenticated user.

---

## 🔗 URL Creation Flow

```text
User submits long URL (+ optional custom alias)
        │
        ▼
Validate URL & expiration
        │
        ▼
Validate custom alias format, reserved slugs & uniqueness
(or generate unique 6-character short code)
        │
        ▼
Save URL + user ID
        │
        ▼
Return short URL (with copy & QR code options)
```

Example:

```text
Original URL
https://example.com/my-long-project-url

        ↓

Shortex

        ↓

https://shortex.vercel.app/aB92xK
```

---

## 📈 Click Tracking

Whenever a short URL is opened:

```text
Short URL
    │
    ▼
Find URL by shortCode
    │
    ▼
Check active status & expiration
    │
    ▼
Increment total clicks
    │
    ▼
Compute salted visitor hash & update unique clicks
    │
    ▼
Store click timestamp
    │
    ▼
Redirect to original URL
```

Each click is recorded in the URL's `clickHistory`, allowing the dashboard to calculate daily and weekly analytics.

---

## 🔑 Password Recovery

Shortex implements a secure password-reset flow.

```text
Forgot Password
       │
       ▼
Generate random reset token
       │
       ▼
Hash token before storing
       │
       ▼
Store token + expiration
       │
       ▼
Send reset email
       │
       ▼
User opens reset link
       │
       ▼
Token verified
       │
       ▼
New password hashed
       │
       ▼
Reset token removed
```

Reset tokens expire after **15 minutes**.

---

## ⚙️ Environment Variables

### Backend

Create:

```text
backend/.env
```

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:3000
```

### Frontend

Create:

```text
frontend/.env
```

```env
VITE_API_URL=http://localhost:3000
```

For production:

```env
VITE_API_URL=https://your-backend-url.vercel.app
```

> Never commit `.env` files or expose secrets in your repository.

---

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Raza9627/Shortex.git
```

```bash
cd Shortex
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure backend environment variables

Create:

```text
backend/.env
```

and add the required variables.

### 4. Start backend

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:3000
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Configure frontend environment

Create:

```text
frontend/.env
```

```env
VITE_API_URL=http://localhost:3000
```

### 7. Start frontend

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

---

## 🌐 API Overview

### Authentication

| Method  | Endpoint                          | Description            |
| ------- | --------------------------------- | ---------------------- |
| `POST`  | `/api/auth/register`              | Register a user        |
| `POST`  | `/api/auth/login`                 | Login                  |
| `POST`  | `/api/auth/logout`                | Logout                 |
| `GET`   | `/api/auth/profile`               | Get profile            |
| `PATCH` | `/api/auth/profile`               | Update profile         |
| `PATCH` | `/api/auth/change-password`       | Change password        |
| `POST`  | `/api/auth/forgot-password`       | Request password reset |
| `POST`  | `/api/auth/reset-password/:token` | Reset password         |
| `GET`   | `/api/auth/users`                 | Get users              |

### URL Management

| Method   | Endpoint                      | Description            |
| -------- | ----------------------------- | ---------------------- |
| `GET`    | `/api/urls`                   | Get user's URLs        |
| `POST`   | `/api/urls`                   | Create short URL       |
| `DELETE` | `/api/urls/:id`               | Delete URL             |
| `PATCH`  | `/api/urls/:id/disable`       | Disable URL            |
| `PATCH`  | `/api/urls/:id/enable`        | Enable URL             |
| `GET`    | `/api/urls/analytics`         | Get analytics          |
| `GET`    | `/api/urls/analytics/details` | Get detailed analytics |
| `GET`    | `/api/urls/analytics/weekly`  | Get weekly analytics   |

### Redirect

```text
GET /:shortCode
```

Example:

```text
GET /my-launch
```

---

## 🧠 What I Learned

Building Shortex helped me understand how different parts of a full-stack application work together.

### Backend

* Designing REST APIs
* Express routing
* Middleware
* JWT authentication
* Password hashing
* MongoDB data modeling
* Mongoose queries
* URL validation
* Error handling
* Password reset security
* Email integration
* Hardening APIs with helmet, express-rate-limit, trust proxy, and restricted CORS
* Salted SHA-256 visitor hashing for unique click deduplication
* Custom alias validation, reserved slug checks, and collision handling

### Frontend

* React component architecture
* React Router
* Protected routes
* API integration with Axios
* Authentication state
* Loading and error states
* Responsive UI design
* Dashboard data management
* Generating and exporting QR codes as PNGs via qrcode.react and HTML5 Canvas

### Full-Stack

* Connecting frontend and backend
* Authentication across client and server
* User-specific database queries
* Environment variables
* CORS
* Production deployment
* Debugging production API issues
* Deploying a monorepo
* Resolving cross-domain redirect routing and CORS issues in production

---

## 🔒 Security Considerations

Shortex includes several security-oriented practices:

* Passwords are hashed using bcrypt.
* JWTs are verified through authentication middleware.
* Reset tokens are cryptographically generated.
* Reset tokens are hashed before database storage.
* Reset tokens expire after 15 minutes.
* User-owned URLs are queried using both URL ID and authenticated user ID.
* Sensitive environment variables are excluded through `.gitignore`.
* Only HTTP and HTTPS URLs are accepted.
* HTTP security headers (helmet), API rate limiting (express-rate-limit), trust proxy, and restricted CORS origins protect endpoints against abuse.
* Custom aliases are validated against reserved application routes and duplicate collisions.

---

## 🚧 Future Improvements

Possible future improvements include:

* [ ] Geographic analytics
* [ ] Link preview
* [ ] Redis caching
* [ ] Background jobs
* [ ] Automated testing
* [ ] CI/CD pipeline
* [ ] Improved monitoring and logging

---


## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/your-feature
```

3. Commit your changes

```bash
git commit -m "Add your feature"
```

4. Push the branch

```bash
git push origin feature/your-feature
```

5. Open a Pull Request

---

## 📄 License

This project is currently available for educational and portfolio purposes.

---

## 👨‍💻 Author

**Raza**

Built with ❤️ using the MERN stack.

⭐ If you found this project interesting, consider giving the repository a star!
