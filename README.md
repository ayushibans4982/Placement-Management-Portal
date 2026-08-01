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

## 📸 Project Screenshots

### Home Page

![Home Page](screenshots/home-page.png)

---

### Student Registration

![Student Login](screenshots/student-registration.png)

---

### Student Login

![Student Login](screenshots/student-login.png)

---

### Student Profile

![Student Profile](screenshots/student-profile.png)

---

### Available Jobs

![Jobs](screenshots/available-jobs.png)

---

### My Applications

![Applications](screenshots/my-applications.png)

---

### Student Dashboard

![Student Dashboard](screenshots/student-dashboard.png)

---

### Company Registration

![Company Registration](screenshots/company-registration.png)

---

### Company Login

![Company Login](screenshots/company-login.png)

---

### Company Profile

![Company Profile](screenshots/company-profile.png)

---

### Posting Job

![Posting Job](screenshots/posting-job.png)

---

### My Jobs

![My Jobs](screenshots/my-jobs.png)

---

### Applicants

![Applicants](screenshots/applicants.png)

---

### Comapny Dashboard

![Company Dashboard](screenshots/company-dashboard.png)

---

### MongoDB Database

![MongoDB](screenshots/mongo-db.png)

---

### Postman

![Postman](screenshots/postman.png)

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
