import re
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app import models
from app.database import get_db
from app.dependencies import get_current_student

router = APIRouter(
    prefix="/resume-interview",
    tags=["Resume Interview Coach"],
)


SKILL_QUESTIONS = {
    "python": [
        "What are the main features of Python?",
        "Explain the difference between lists and tuples.",
        "What is object-oriented programming in Python?",
        "What are Python decorators?",
    ],
    "java": [
        "Explain the main principles of Java.",
        "What is the difference between JDK, JRE and JVM?",
        "Explain inheritance and polymorphism in Java.",
    ],
    "c++": [
        "What is the difference between C and C++?",
        "Explain pointers and references in C++.",
        "What is object-oriented programming in C++?",
    ],
    "sql": [
        "What are SQL joins?",
        "Explain database normalization.",
        "What is the difference between DELETE, TRUNCATE and DROP?",
    ],
    "mysql": [
        "What is MySQL?",
        "Explain primary keys and foreign keys.",
        "What is database normalization?",
    ],
    "javascript": [
        "What is the difference between var, let and const?",
        "Explain promises and async/await.",
        "What is the DOM?",
    ],
    "react": [
        "What are React components?",
        "Explain props and state.",
        "What are React hooks?",
    ],
    "html": [
        "What is semantic HTML?",
        "What is the difference between div and span?",
    ],
    "css": [
        "Explain the CSS box model.",
        "What is the difference between Flexbox and Grid?",
    ],
    "fastapi": [
        "What is FastAPI?",
        "What is dependency injection?",
        "How does FastAPI validate request data?",
    ],
    "machine learning": [
        "What is machine learning?",
        "Explain supervised and unsupervised learning.",
        "What is overfitting?",
    ],
    "git": [
        "What is Git?",
        "What is the difference between Git and GitHub?",
        "Explain git commit, git push and git pull.",
    ],
    "mongodb": [
        "What is MongoDB?",
        "What is the difference between SQL and NoSQL?",
    ],
}


HR_QUESTIONS = [
    "Tell me about yourself.",
    "Why should we hire you?",
    "What are your strengths and weaknesses?",
    "Describe a challenging situation you faced and how you handled it.",
    "Where do you see yourself in five years?",
]


class StartInterviewRequest(BaseModel):
    question_limit: int = Field(default=10, ge=5, le=20)


class AnswerRequest(BaseModel):
    attempt_id: int
    question_index: int
    answer: str = Field(min_length=1, max_length=5000)


def extract_skills(resume_text):
    text = resume_text.lower()
    found = []

    for skill in SKILL_QUESTIONS:
        pattern = r"(?<![a-z0-9])" + re.escape(skill) + r"(?![a-z0-9])"

        if re.search(pattern, text):
            found.append(skill)

    return found


def extract_projects(resume_text):
    lines = [line.strip(" \t•-*") for line in resume_text.splitlines() if line.strip()]

    projects = []
    project_section = False

    for line in lines:
        lower = line.lower()

        if any(
            word in lower
            for word in [
                "project",
                "projects",
                "academic projects",
                "personal projects",
            ]
        ):
            project_section = True
            continue

        if project_section:
            if any(
                word in lower
                for word in [
                    "education",
                    "experience",
                    "certification",
                    "skills",
                    "achievements",
                ]
            ):
                project_section = False
                continue

            if len(line) >= 8 and len(projects) < 5:
                projects.append(line[:250])

    return projects


def generate_resume_questions(resume_text, question_limit):
    questions = []
    skills = extract_skills(resume_text)
    projects = extract_projects(resume_text)

    # Questions based on actual resume skills.
    for skill in skills:
        for question in SKILL_QUESTIONS[skill]:
            questions.append(
                {
                    "category": "Technical",
                    "topic": skill.title(),
                    "question": question,
                }
            )

    # Questions based on projects mentioned in the resume.
    for project in projects:
        questions.extend(
            [
                {
                    "category": "Project Deep Dive",
                    "topic": project,
                    "question": (
                        f"Explain your project '{project}'. "
                        "What problem does it solve?"
                    ),
                },
                {
                    "category": "Project Deep Dive",
                    "topic": project,
                    "question": (
                        f"What technologies did you use in '{project}', "
                        "and why did you choose them?"
                    ),
                },
                {
                    "category": "Project Deep Dive",
                    "topic": project,
                    "question": (
                        f"What was the most challenging part of "
                        f"'{project}' and how did you solve it?"
                    ),
                },
            ]
        )

    # Add HR questions.
    for question in HR_QUESTIONS:
        questions.append(
            {
                "category": "HR",
                "topic": "General",
                "question": question,
            }
        )

    # Remove duplicates.
    unique_questions = []
    seen = set()

    for item in questions:
        key = item["question"].lower()

        if key not in seen:
            seen.add(key)
            unique_questions.append(item)

    # Keep a useful mix of technical, project and HR questions.
    return unique_questions[:question_limit], skills, projects


def evaluate_answer(question, answer, topic):
    """
    Rule-based practice feedback.
    This is an approximate practice score, not an AI assessment.
    """

    words = re.findall(r"\b[\w+#.-]+\b", answer.lower())
    word_count = len(words)

    score = 0

    if word_count >= 40:
        score += 3
    elif word_count >= 20:
        score += 2
    elif word_count >= 8:
        score += 1

    if topic and topic.lower() in answer.lower():
        score += 2

    explanation_words = [
        "because",
        "therefore",
        "using",
        "implemented",
        "developed",
        "created",
        "solved",
        "result",
        "improved",
        "experience",
        "example",
    ]

    matched = [word for word in explanation_words if word in answer.lower()]

    score += min(len(matched), 3)

    if word_count >= 20:
        score += 1

    score = min(score, 10)

    if score >= 8:
        feedback = "Good answer! You have explained your response clearly."
    elif score >= 5:
        feedback = "Decent attempt. Add more details and practical examples."
    else:
        feedback = "Your answer needs improvement. Explain the concept more clearly."

    suggestions = [
        "Start with a clear definition or direct response.",
        "Explain the concept with a practical example.",
        "Connect your answer to your resume or project experience.",
        "Finish with the result or what you learned.",
    ]

    return {
        "score": score,
        "feedback": feedback,
        "word_count": word_count,
        "matched_explanation_terms": matched,
        "suggestions": suggestions,
        "sample_answer_guidance": (
            "Structure your answer using: "
            "Concept, Explanation, Practical Example and Result. "
            "Use your actual experience and avoid inventing details."
        ),
    }


@router.get("/latest-resume")
def get_latest_resume(
    current_student: models.Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    resume = (
        db.query(models.Resume)
        .filter(models.Resume.student_id == current_student.id)
        .order_by(models.Resume.uploaded_at.desc())
        .first()
    )

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Please upload your resume before starting an interview.",
        )

    return {
        "resume_id": resume.id,
        "file_name": resume.file_name,
        "uploaded_at": resume.uploaded_at,
    }


@router.post("/start")
def start_interview(
    request: StartInterviewRequest,
    current_student: models.Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    resume = (
        db.query(models.Resume)
        .filter(models.Resume.student_id == current_student.id)
        .order_by(models.Resume.uploaded_at.desc())
        .first()
    )

    if not resume or not resume.extracted_text:
        raise HTTPException(
            status_code=400,
            detail="Upload a readable resume before starting your interview.",
        )

    questions, skills, projects = generate_resume_questions(
        resume.extracted_text,
        request.question_limit,
    )

    if not questions:
        raise HTTPException(
            status_code=400,
            detail="Unable to generate questions from this resume.",
        )

    attempt = models.ResumeInterviewAttempt(
        student_id=current_student.id,
        resume_id=resume.id,
        questions_and_answers=[
            {
                **item,
                "answer": None,
                "evaluation": None,
            }
            for item in questions
        ],
        total_questions=len(questions),
        overall_score=None,
        status="in_progress",
    )

    db.add(attempt)
    db.commit()
    db.refresh(attempt)

    return {
        "message": "Your resume-based interview has started.",
        "attempt_id": attempt.id,
        "resume_id": resume.id,
        "file_name": resume.file_name,
        "total_questions": len(questions),
        "skills_found": skills,
        "projects_found": projects,
        "questions": [
            {
                "question_index": index,
                **item,
            }
            for index, item in enumerate(questions)
        ],
    }


@router.post("/submit-answer")
def submit_answer(
    request: AnswerRequest,
    current_student: models.Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    attempt = (
        db.query(models.ResumeInterviewAttempt)
        .filter(
            models.ResumeInterviewAttempt.id == request.attempt_id,
            models.ResumeInterviewAttempt.student_id == current_student.id,
        )
        .first()
    )

    if not attempt:
        raise HTTPException(
            status_code=404,
            detail="Interview attempt not found.",
        )

    if attempt.status == "completed":
        raise HTTPException(
            status_code=400,
            detail="This interview has already been completed.",
        )

    questions = attempt.questions_and_answers

    if request.question_index < 0 or request.question_index >= len(questions):
        raise HTTPException(
            status_code=400,
            detail="Invalid question number.",
        )

    item = questions[request.question_index]

    if item["answer"] is not None:
        raise HTTPException(
            status_code=400,
            detail="This question has already been answered.",
        )

    evaluation = evaluate_answer(
        item["question"],
        request.answer,
        item["topic"],
    )

    item["answer"] = request.answer
    item["evaluation"] = evaluation

    attempt.questions_and_answers = list(questions)

    db.commit()

    return {
        "message": "Answer evaluated successfully.",
        "question_index": request.question_index,
        "evaluation": evaluation,
    }


@router.post("/{attempt_id}/complete")
def complete_interview(
    attempt_id: int,
    current_student: models.Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    attempt = (
        db.query(models.ResumeInterviewAttempt)
        .filter(
            models.ResumeInterviewAttempt.id == attempt_id,
            models.ResumeInterviewAttempt.student_id == current_student.id,
        )
        .first()
    )

    if not attempt:
        raise HTTPException(
            status_code=404,
            detail="Interview attempt not found.",
        )

    questions = attempt.questions_and_answers

    if attempt.status == "completed":
        raise HTTPException(
            status_code=400,
            detail="This interview is already completed.",
        )

    answered = [item for item in questions if item.get("evaluation") is not None]

    if not answered:
        raise HTTPException(
            status_code=400,
            detail="Answer at least one question before completing.",
        )

    scores = [item["evaluation"]["score"] for item in answered]

    overall_score = sum(scores) / len(scores)

    attempt.overall_score = round(overall_score, 2)
    attempt.status = "completed"
    attempt.completed_at = datetime.utcnow()

    db.commit()
    db.refresh(attempt)

    return {
        "message": "Interview completed successfully.",
        "attempt_id": attempt.id,
        "total_questions": attempt.total_questions,
        "answered_questions": len(answered),
        "overall_score": attempt.overall_score,
        "status": attempt.status,
        "results": questions,
    }


@router.get("/history")
def get_interview_history(
    current_student: models.Student = Depends(get_current_student),
    db: Session = Depends(get_db),
):
    attempts = (
        db.query(models.ResumeInterviewAttempt)
        .filter(models.ResumeInterviewAttempt.student_id == current_student.id)
        .order_by(models.ResumeInterviewAttempt.created_at.desc())
        .all()
    )

    return [
        {
            "attempt_id": attempt.id,
            "resume_id": attempt.resume_id,
            "total_questions": attempt.total_questions,
            "overall_score": attempt.overall_score,
            "status": attempt.status,
            "created_at": attempt.created_at,
            "completed_at": attempt.completed_at,
        }
        for attempt in attempts
    ]
