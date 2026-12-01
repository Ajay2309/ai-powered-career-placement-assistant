from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
import re

from app.dependencies import get_current_student

router = APIRouter(prefix="/ai-resume", tags=["AI Resume Generator"])


class SummaryRequest(BaseModel):
    skills: str = Field(min_length=2, max_length=2000)
    education: str = Field(min_length=2, max_length=2000)
    experience: str = Field(default="Fresher", max_length=2000)
    career_goal: str = Field(min_length=2, max_length=1000)


class ProjectRequest(BaseModel):
    project_name: str = Field(min_length=2, max_length=200)
    technologies: str = Field(min_length=2, max_length=1000)
    project_details: str = Field(min_length=10, max_length=3000)


class BulletRequest(BaseModel):
    bullet_point: str = Field(min_length=5, max_length=2000)
    target_role: str = Field(default="Software Developer", max_length=200)


class AIContentResponse(BaseModel):
    generated_content: str


def clean_text(value: str) -> str:
    return re.sub(r"\s+", " ", value or "").strip(" \t\r\n.;")


def split_items(value: str) -> list[str]:
    return [clean_text(x) for x in re.split(r"[,;\n]+", value or "") if clean_text(x)]


def make_professional_summary(request: SummaryRequest) -> str:
    skills = ", ".join(split_items(request.skills))
    education = clean_text(request.education)
    experience = clean_text(request.experience)
    goal = clean_text(request.career_goal)

    parts = []
    if education and education.lower() not in {"not provided", "education details not provided"}:
        parts.append(f"{education} student with an academic background relevant to technology and software development.")
    else:
        parts.append("Motivated candidate with an interest in technology and software development.")
    if skills:
        parts.append(f"Knowledge of {skills}.")
    if experience and experience.lower() not in {"fresher", "none", "no experience"}:
        parts.append(f"Experience includes {experience}.")
    else:
        parts.append("Eager to apply academic knowledge and technical skills to practical projects and professional opportunities.")
    if goal:
        parts.append(f"Seeking opportunities as a {goal}.")
    return " ".join(parts)


def make_project_description(request: ProjectRequest) -> str:
    name = clean_text(request.project_name)
    technologies = split_items(request.technologies)
    details = clean_text(request.project_details)
    sentences = [clean_text(x) for x in re.split(r"(?<=[.!?])\s+|[\n]+", details) if clean_text(x)]

    bullets = []
    if sentences:
        first = sentences[0]
        first = first[0].upper() + first[1:] if first[0].islower() else first
        bullets.append(f"• {name}: {first.rstrip('.')} .".replace(" .", "."))
        for sentence in sentences[1:4]:
            sentence = sentence[0].upper() + sentence[1:] if sentence[0].islower() else sentence
            bullets.append(f"• {sentence.rstrip('.')} .".replace(" .", "."))
    if technologies:
        bullets.append(f"• Technologies used: {', '.join(technologies)}.")
    return "\n".join(bullets[:5])


def improve_bullet_text(request: BulletRequest) -> str:
    original = clean_text(request.bullet_point)
    lowered = original.lower()

    replacements = [
        (r"^(i\s+)?(was\s+)?responsible\s+for\s+", "Handled "),
        (r"^(i\s+)?worked\s+on\s+", "Contributed to "),
        (r"^(i\s+)?helped\s+(to\s+)?", "Supported "),
        (r"^(i\s+)?was\s+involved\s+in\s+", "Contributed to "),
        (r"^(i\s+)?did\s+work\s+on\s+", "Contributed to "),
        (r"^(i\s+)?used\s+", "Applied "),
        (r"^created\s+", "Developed "),
        (r"^built\s+", "Developed "),
        (r"^designed\s+", "Designed "),
        (r"^developed\s+", "Developed "),
        (r"^managed\s+", "Managed "),
        (r"^maintained\s+", "Maintained "),
        (r"^handled\s+", "Managed "),
        (r"^tested\s+", "Tested "),
        (r"^checked\s+", "Verified "),
        (r"^analysed\s+", "Analyzed "),
        (r"^analyzed\s+", "Analyzed "),
        (r"^implemented\s+", "Implemented "),
        (r"^integrated\s+", "Integrated "),
    ]

    improved = original
    for pattern, replacement_text in replacements:
        match = re.match(pattern, original, flags=re.IGNORECASE)
        if match:
            remainder = original[match.end():].strip()
            if remainder:
                improved = replacement_text + remainder[0].lower() + remainder[1:]
            break

    improved = improved.strip()
    if improved:
        improved = improved[0].upper() + improved[1:]
    if improved and not improved.endswith((".", "!", "?")):
        improved += "."
    return improved


@router.post("/professional-summary", response_model=AIContentResponse)
def generate_professional_summary(request: SummaryRequest, current_student=Depends(get_current_student)):
    return {"generated_content": make_professional_summary(request)}


@router.post("/project-description", response_model=AIContentResponse)
def generate_project_description(request: ProjectRequest, current_student=Depends(get_current_student)):
    return {"generated_content": make_project_description(request)}


@router.post("/improve-bullet", response_model=AIContentResponse)
def improve_resume_bullet(request: BulletRequest, current_student=Depends(get_current_student)):
    return {"generated_content": improve_bullet_text(request)}

