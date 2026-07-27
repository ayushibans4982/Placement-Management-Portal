# Placement Management Portal

A Full Stack Placement Management Portal built using the MERN Stack.

This portal helps students search and apply for jobs while allowing companies to post jobs and manage applicants.

---

## Features

### Student Module

- Student Registration
- Student Login (JWT Authentication)
- View Profile
- Edit Profile
- Upload Resume (PDF)
- Browse Available Jobs
- Apply for Jobs
- View My Applications

---

### Company Module

- Company Registration
- Company Login (JWT Authentication)
- Company Profile
- Upload Company Logo
- Post New Jobs
- View Posted Jobs
- View Applicants
- Select / Reject Applicants

---

## 🛠 Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- Bootstrap 5

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication

- JSON Web Token (JWT)
- bcrypt.js

### File Upload

- Multer

---

## Project Structure

```
placement-project/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

---

### Backend Setup

```bash
cd backend

npm install

npm run dev
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Create a `.env` file inside the backend folder.

```
PORT=3000

MONGO_URI=Your_MongoDB_Connection_String

JWT_SECRET=Your_JWT_Secret
```

---

## Screenshots
## 📸 Screenshots

Screenshots will be added after the project is fully completed.

The following screenshots will be included:

- 🏠 Home Page
- 👨‍🎓 Student Login
- 📝 Student Registration
- 👤 Student Dashboard
- 💼 Available Jobs
- 📄 Student Profile
- 📋 My Applications
- 🏢 Company Login
- 🏢 Company Registration
- 🏢 Company Dashboard
- ➕ Post Job
- 📂 My Jobs
- 👥 Applicants Page
- 🏢 Company Profile
- 🌐 Companies Page

---

## Future Scope

- Email Notifications
- Interview Scheduling
- Admin Dashboard
- Search & Filters
- AI Resume Analysis
- Company Reviews
- Placement Statistics

---

## Author

**Ayushi Bansal**

B.Tech Computer Science Engineering

---

## License

This project is developed for educational purposes.
