
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, Depends, HTTPException, status, Form
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app import models, schemas
from app.auth import create_access_token
from app.database import Base, engine, get_db
from app.security import hash_password, verify_password
from app.dependencies import get_current_student
from app.resume import router as resume_router
from app.jobs import router as jobs_router
from app.assessment import router as assessment_router
from app.live_jobs import router as live_jobs_router
from app.application_tracker import router as application_tracker_router
from app.notifications import router as notifications_router
from app.ai_resume import router as ai_resume_router
from app.password_reset import router as password_reset_router



# Create database tables if they do not exist.
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="AI-Powered Career & Placement Assistant",
    description="An AI-powered platform for career guidance and placement preparation.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://ai-powered-career-placement-assista.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume_router)
app.include_router(jobs_router)
app.include_router(assessment_router)
app.include_router(live_jobs_router)
app.include_router(application_tracker_router)
app.include_router(notifications_router)
app.include_router(ai_resume_router)
app.include_router(password_reset_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to AI-Powered Career & Placement Assistant!",
        "status": "Backend is running successfully",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "AI-Powered Career & Placement Assistant",
    }


@app.get("/db-health")
def database_health_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "connected",
            "database": "career_placement_db",
            "message": "PostgreSQL connection successful!",
        }

    except SQLAlchemyError:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed. Check your database settings.",
        )


@app.post(
    "/register",
    response_model=schemas.StudentResponse,
    status_code=status.HTTP_201_CREATED,
)
def register_student(
    student: schemas.StudentCreate,
    db: Session = Depends(get_db),
):
    existing_student = (
        db.query(models.Student)
        .filter(models.Student.email == student.email)
        .first()
    )

    if existing_student:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A student with this email already exists.",
        )

    new_student = models.Student(
        full_name=student.full_name,
        email=student.email,
        password_hash=hash_password(student.password),
        branch=student.branch,
        graduation_year=student.graduation_year,
    )

    try:
        db.add(new_student)
        db.commit()
        db.refresh(new_student)

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to register student. Please try again.",
        )

    return new_student

@app.post(
    "/login",
    response_model=schemas.TokenResponse,
)
def login_student(
    student: schemas.StudentLogin,
    db: Session = Depends(get_db),
):
    # Find the student using their email.
    existing_student = (
        db.query(models.Student)
        .filter(models.Student.email == student.email)
        .first()
    )

    # Verify the password.
    password_valid = False

    if existing_student:
        password_valid = verify_password(
            student.password,
            existing_student.password_hash,
    )

    print("LOGIN DEBUG - Student found:", existing_student is not None)
    print("LOGIN DEBUG - Password valid:",      password_valid)

    if not existing_student or not password_valid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Generate a JWT access token.
    access_token = create_access_token(
        data={"sub": str(existing_student.id)}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
    }

@app.get(
    "/profile",
    response_model=schemas.StudentResponse,
)
def get_student_profile(
    current_student: models.Student = Depends(get_current_student),
):
    return current_student

@app.put(
    "/profile",
    response_model=schemas.StudentResponse,
)
def update_student_profile(
    student_update: schemas.StudentUpdate,
    current_student: models.Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    update_data = student_update.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(current_student, field, value)

    db.commit()
    db.refresh(current_student)

    return current_student

@app.get(
    "/dashboard",
    response_model=schemas.StudentDashboardResponse,
)
def get_student_dashboard(
    current_student: models.Student = Depends(get_current_student),
):
    return current_student

@app.post("/token", response_model=schemas.TokenResponse)
def login_for_swagger(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
):
    existing_student = (
        db.query(models.Student)
        .filter(models.Student.email == form_data.username)
        .first()
    )

    if not existing_student or not verify_password(
        form_data.password,
        existing_student.password_hash,
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    access_token = create_access_token(
        data={"sub": str(existing_student.id)}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
    }

@app.post("/change-password")
def change_password(
    password_data: schemas.ChangePasswordRequest,
    current_student: models.Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    # Verify the existing password.
    if not verify_password(
        password_data.current_password,
        current_student.password_hash,
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect.",
        )

    # Prevent setting the same password again.
    if verify_password(
        password_data.new_password,
        current_student.password_hash,
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be different from the current password.",
        )

    try:
        current_student.password_hash = hash_password(
            password_data.new_password
        )
        db.commit()

        return {
            "message": "Password changed successfully."
        }

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to change password. Please try again.",
        )
