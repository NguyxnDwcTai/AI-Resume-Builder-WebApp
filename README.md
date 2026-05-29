# 🚀 AI Resume Builder

<div align="center">

![AI Resume Builder Banner](https://img.shields.io/badge/AI%20Resume%20Builder-v1.0.0-6366f1?style=for-the-badge&logo=sparkles&logoColor=white)

**Build stunning, professional resumes in seconds — powered by Google Gemini AI**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini-2.5%20Flash-4285F4?style=flat-square&logo=google&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](./LICENSE)

[✨ Features](#-features) · [🛠️ Tech Stack](#️-tech-stack) · [⚡ Quick Start](#-quick-start) · [📁 Project Structure](#-project-structure) · [🔌 API Reference](#-api-reference) · [🤝 Contributing](#-contributing)

</div>

---

## 📖 Overview

**AI Resume Builder** is a full-stack web application that helps users create professional, polished resumes in minutes. With AI-powered content enhancement powered by Google Gemini, multiple beautiful templates, and real-time preview — anyone can craft a standout CV without being a design expert.

> 💡 Upload your old PDF resume and let the AI extract and structure your information automatically!

---

## ✨ Features

### 🤖 AI-Powered Writing
- **Enhance Professional Summary** — AI rewrites your summary into a compelling, action-oriented paragraph
- **Enhance Job Descriptions** — AI transforms bullet points into powerful, achievement-driven statements
- **Auto-generate from scratch** — Enter just your job title and company; AI writes the entire description for you
- **Smart Resume Upload** — Upload a PDF resume; AI extracts and structures all your information automatically

### 🎨 Design & Templates
- **4 Professional Templates** — Classic, Modern, Minimal, and Minimal with Image
- **Custom Accent Colors** — Choose from curated color palettes to personalize your resume
- **Real-time Preview** — See changes instantly as you type
- **Print to PDF** — Download your resume in PDF format directly from the browser

### 👤 Profile & Images
- **Profile Photo Upload** — Upload a professional photo with ImageKit CDN storage
- **AI Background Removal** — One-click background removal powered by ImageKit's transformation API
- **Centered & Optimized** — Photos are automatically cropped and centered

### 🔗 Sharing & Collaboration
- **Public Resume Links** — Make your resume publicly accessible with a shareable URL
- **Privacy Toggle** — Switch between public and private modes at any time

### 🔐 Authentication
- **JWT-based Auth** — Secure sign up and login with JSON Web Tokens
- **Password Hashing** — Passwords securely stored using bcrypt
- **Protected Routes** — All personal data behind authentication middleware

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 19 | UI Framework |
| **Vite** | 8 | Build Tool & Dev Server |
| **Tailwind CSS** | v4 | Styling |
| **Redux Toolkit** | 2.x | State Management |
| **React Router DOM** | 7 | Client-side Routing |
| **Axios** | 1.x | HTTP Client |
| **Lucide React** | Latest | Icons |
| **React Hot Toast** | 2.x | Toast Notifications |
| **react-pdftotext** | 1.x | PDF Text Extraction |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | 18+ | Runtime Environment |
| **Express.js** | 5 | Web Framework |
| **MongoDB + Mongoose** | 9.x | Database & ODM |
| **Google Gemini AI** | 2.5 Flash | AI Content Generation |
| **ImageKit** | 7.x | Image Storage & Transformations |
| **JWT** | 9.x | Authentication |
| **bcrypt** | 6.x | Password Hashing |
| **Multer** | 2.x | File Upload Handling |

---

## 📁 Project Structure

```
AI Resume Builder App/
├── 📂 backend/
│   ├── 📂 config/
│   │   ├── ai.js            # Google Gemini AI client
│   │   ├── db.js            # MongoDB connection
│   │   ├── imagekit.js      # ImageKit configuration
│   │   └── multer.js        # File upload config
│   ├── 📂 controllers/
│   │   ├── aiController.js      # AI enhance & upload endpoints
│   │   ├── resumeController.js  # Resume CRUD operations
│   │   └── userController.js    # Auth & user management
│   ├── 📂 middlewares/
│   │   └── authMiddleware.js    # JWT protection middleware
│   ├── 📂 models/
│   │   ├── Resume.js        # Resume Mongoose schema
│   │   └── User.js          # User Mongoose schema
│   ├── 📂 routes/
│   │   ├── aiRoutes.js      # /api/ai/*
│   │   ├── resumeRoutes.js  # /api/resumes/*
│   │   └── userRoutes.js    # /api/users/*
│   ├── .env                 # Environment variables (not committed)
│   ├── package.json
│   └── server.js            # Express app entry point
│
└── 📂 frontend/
    └── 📂 client/
        ├── 📂 public/
        │   ├── favicon.ico
        │   └── logo.svg
        ├── 📂 src/
        │   ├── 📂 app/
        │   │   └── store.js         # Redux store
        │   ├── 📂 assets/
        │   │   └── assets.js        # Static data & dummy data
        │   ├── 📂 components/
        │   │   ├── 📂 home/         # Landing page sections
        │   │   │   ├── Banner.jsx
        │   │   │   ├── CallToAction.jsx
        │   │   │   ├── Features.jsx
        │   │   │   ├── Footer.jsx
        │   │   │   ├── Hero.jsx
        │   │   │   ├── Testimonial.jsx
        │   │   │   └── Title.jsx
        │   │   ├── 📂 templates/    # Resume Templates
        │   │   │   ├── ClassicTemplate.jsx
        │   │   │   ├── MinimalImageTemplate.jsx
        │   │   │   ├── MinimalTemplate.jsx
        │   │   │   └── ModernTemplate.jsx
        │   │   ├── ColorPicker.jsx
        │   │   ├── EducationForm.jsx
        │   │   ├── ExperienceForm.jsx
        │   │   ├── Loader.jsx
        │   │   ├── Navbar.jsx
        │   │   ├── PersonalInfoForm.jsx
        │   │   ├── ProfessionalSummaryForm.jsx
        │   │   ├── ProjectForm.jsx
        │   │   ├── ResumePreview.jsx
        │   │   ├── SkillsForm.jsx
        │   │   └── TemplateSelector.jsx
        │   ├── 📂 config/
        │   │   └── api.js           # Axios instance
        │   ├── 📂 pages/
        │   │   ├── Dashboard.jsx    # Resume management dashboard
        │   │   ├── Home.jsx         # Landing page
        │   │   ├── Layout.jsx       # Auth guard layout
        │   │   ├── Login.jsx        # Sign in / Sign up page
        │   │   ├── Preview.jsx      # Public resume viewer
        │   │   └── ResumeBuilder.jsx # Resume editor
        │   ├── App.jsx
        │   ├── index.css
        │   └── main.jsx
        ├── index.html
        ├── package.json
        └── vite.config.js
```

---

## ⚡ Quick Start

### Prerequisites

Before you begin, ensure you have the following:

- **Node.js** >= 18.x — [Download](https://nodejs.org/)
- **npm** >= 9.x
- **MongoDB Atlas** account — [Create free cluster](https://www.mongodb.com/cloud/atlas)
- **Google AI Studio** API Key — [Get key](https://ai.google.dev/)
- **ImageKit** account — [Sign up](https://imagekit.io/)

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-resume-builder.git
cd ai-resume-builder
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
# Server
PORT=3000

# Database
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/<dbname>

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key_here

# ImageKit
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id
```

Start the backend server:

```bash
# Development (with hot reload)
npm run dev

# Production
npm start
```

> ✅ Backend will run on **http://localhost:3000**

---

### 3. Frontend Setup

```bash
cd frontend/client
npm install
```

Create a `.env` file in the `frontend/client/` directory:

```env
VITE_BASE_URL=http://localhost:3000/
```

Start the frontend dev server:

```bash
npm run dev
```

> ✅ Frontend will run on **http://localhost:5173**

---

## 🔌 API Reference

### 🔐 Authentication — `/api/users`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/users/register` | ❌ | Register a new user |
| `POST` | `/api/users/login` | ❌ | Login and receive JWT token |
| `GET` | `/api/users/resumes` | ✅ | Get all resumes for logged-in user |

### 📄 Resumes — `/api/resumes`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/resumes/create` | ✅ | Create a new blank resume |
| `GET` | `/api/resumes/get/:resumeId` | ✅ | Get a specific resume by ID |
| `PUT` | `/api/resumes/update` | ✅ | Update resume data + optional image upload |
| `DELETE` | `/api/resumes/delete/:resumeId` | ✅ | Delete a resume |
| `GET` | `/api/resumes/public/:resumeId` | ❌ | View a public resume |

### 🤖 AI — `/api/ai`

| Method | Endpoint | Auth | Body | Description |
|--------|----------|------|------|-------------|
| `POST` | `/api/ai/enhance-pro-sum` | ✅ | `{ summary }` | AI-enhance professional summary |
| `POST` | `/api/ai/enhance-job-desc` | ✅ | `{ jobDescription }` | AI-enhance job description |
| `POST` | `/api/ai/upload-resume` | ✅ | `{ resumeText, title }` | Parse PDF text into structured resume |

> 🔑 **Authentication:** Pass the JWT token in the `Authorization` header (no "Bearer " prefix required).

---

## 🎨 Resume Templates

| Template | Description |
|----------|-------------|
| **Classic** | Traditional two-column layout with a clean header section |
| **Modern** | Bold accent sidebar with modern typography |
| **Minimal** | Clean, text-focused, maximum whitespace |
| **Minimal + Image** | Minimal layout with a profile photo section |

---

## 🌐 Environment Variables Reference

### Backend (`backend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | ❌ | Server port (default: 3000) |
| `MONGODB_URI` | ✅ | MongoDB Atlas connection string |
| `JWT_SECRET` | ✅ | Secret key for signing JWT tokens |
| `GEMINI_API_KEY` | ✅ | Google Gemini AI API key |
| `IMAGEKIT_PUBLIC_KEY` | ✅ | ImageKit public key |
| `IMAGEKIT_PRIVATE_KEY` | ✅ | ImageKit private key |
| `IMAGEKIT_URL_ENDPOINT` | ✅ | ImageKit URL endpoint |

### Frontend (`frontend/client/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_BASE_URL` | ✅ | Backend API base URL |

---

## 🚢 Deployment

### Backend (Render / Railway / Fly.io)
1. Set all environment variables in your hosting dashboard
2. Set build command: `npm install`
3. Set start command: `npm start`

### Frontend (Vercel / Netlify)
1. Set `VITE_BASE_URL` to your deployed backend URL
2. Build command: `npm run build`
3. Output directory: `dist`

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/amazing-feature`
3. **Commit** your changes: `git commit -m 'feat: add amazing feature'`
4. **Push** to your branch: `git push origin feat/amazing-feature`
5. **Open** a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) — for powering the AI writing features
- [ImageKit](https://imagekit.io/) — for image storage and background removal
- [Lucide Icons](https://lucide.dev/) — for the beautiful icon set
- [Tailwind CSS](https://tailwindcss.com/) — for the utility-first CSS framework

---

<div align="center">

Made with ❤️ by **Duc Tai Nguyen**

⭐ If you found this project helpful, please give it a star!

</div>
