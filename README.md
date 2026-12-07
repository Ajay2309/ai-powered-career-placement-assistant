# CareerPilot AI
### AI-Powered Career & Placement Assistant

CareerPilot AI is a web-based career and placement preparation platform designed to help students prepare for employment opportunities through resume analysis, job recommendations, skill-gap identification, interview preparation, and placement tracking.

## 🚀 Features

- **Student Authentication:** Secure registration and login using JWT authentication.
- **Resume Analysis:** Upload PDF resumes and receive ATS scores, extracted skills, and improvement suggestions.
- **Job Recommendations:** Discover job opportunities based on skills and profile information.
- **Skill Gap Analysis:** Identify missing skills required for selected job roles.
- **Interview Preparation:** Practice role-based interview questions.
- **Mock Assessments:** Attempt technical assessments and review performance.
- **Live Job Search:** Explore job opportunities from external job sources.
- **Application Tracker:** Track job applications and their statuses.
- **Placement Analytics:** View application and assessment statistics.
- **Notifications:** Access placement-related reminders and updates.
- **Resume Builder:** Create and preview professional resumes.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Authentication | JWT |
| Password Security | pwdlib, Argon2 |
| Deployment | Vercel, Render, Neon PostgreSQL |

## 📁 Project Structure

```text
ai-powered-career-placement-assistant/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── database.py
│   │   ├── auth.py
│   │   └── dependencies.py
│   ├── uploads/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── services/
│   ├── public/
│   └── package.json
│
└── README.md
```

*Note: This is the main project structure; additional modules and files may exist.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Ajay2309/ai-powered-career-placement-assistant.git
cd ai-powered-career-placement-assistant
```

### 2. Backend Setup

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the required environment variables in a `.env` file. These include your database configuration and JWT secret. Never commit real credentials.

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend API:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

`http://localhost:5173`

## 🌐 Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Neon PostgreSQL

## 🔐 Security

- Passwords are stored using secure password hashing.
- JWT-based authentication protects student-specific resources.
- Sensitive configuration values are maintained through environment variables.
- Uploaded resumes are handled through the backend.

## 🎯 Project Objective

The primary objective of CareerPilot AI is to provide students with a centralized platform for career development and placement preparation. It combines resume evaluation, job discovery, skill development, interview preparation, and application tracking in one application.

## 👨‍💻 Author

**Ajay Vishwakarma**

B.Tech – Computer Science and Engineering

## 📌 Project Status

Developed as a B.Tech Computer Science and Engineering major project.

---

*CareerPilot AI — Build Your Future. Own Your Career.*