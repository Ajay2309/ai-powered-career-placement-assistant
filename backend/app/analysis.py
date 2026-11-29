
import re


TECHNICAL_SKILLS = [
    "Python",
    "Java",
    "C",
    "C++",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
    "React",
    "Node.js",
    "FastAPI",
    "Django",
    "Flask",
    "SQL",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Data Science",
    "Pandas",
    "NumPy",
    "TensorFlow",
    "PyTorch",
    "Git",
    "GitHub",
    "Docker",
    "AWS",
    "Microsoft Azure",
    "Linux",
    "REST API",
]


def find_skills(text: str) -> list[str]:
    """Identify technical skills from text."""

    found_skills = []

    for skill in TECHNICAL_SKILLS:
        pattern = r"(?<!\w)" + re.escape(skill) + r"(?!\w)"

        if re.search(pattern, text, re.IGNORECASE):
            found_skills.append(skill)

    return found_skills


def analyze_resume_text(text: str) -> dict:
    """Analyze resume skills, statistics, sections, and ATS score."""

    found_skills = find_skills(text)

    words = re.findall(r"\b[\w+#.]+\b", text)
    word_count = len(words)

    text_lower = text.lower()

    # Resume section checks
    sections = {
        "Contact Information": bool(
            re.search(r"\b(email|phone|mobile|linkedin|github)\b", text_lower)
        ),
        "Education": bool(
            re.search(r"\b(education|academic|degree|university|college)\b", text_lower)
        ),
        "Technical Skills": bool(
            re.search(r"\b(skills|technical skills|technologies)\b", text_lower)
        ),
        "Projects": bool(
            re.search(r"\b(projects|project experience|academic projects)\b", text_lower)
        ),
        "Experience": bool(
            re.search(r"\b(experience|internship|employment|work experience)\b", text_lower)
        ),
    }

    section_analysis = {
        section: {
            "present": present,
            "status": "Present" if present else "Missing",
        }
        for section, present in sections.items()
    }

    suggestions = []

    if word_count < 150:
        suggestions.append(
            "Your resume appears short. Consider adding more details about your education, projects, and experience."
        )
    elif word_count > 1000:
        suggestions.append(
            "Your resume is lengthy. Consider keeping it concise and prioritizing relevant information."
        )

    if not found_skills:
        suggestions.append(
            "Add a dedicated technical skills section to highlight your abilities."
        )

    if not sections["Projects"]:
        suggestions.append(
            "Include an academic or personal projects section with technologies used and your contributions."
        )

    if not sections["Education"]:
        suggestions.append(
            "Add an education section with your degree, institution, and graduation year."
        )

    if not sections["Experience"]:
        suggestions.append(
            "Include internships, work experience, volunteering, or relevant practical experience if available."
        )

    if not sections["Contact Information"]:
        suggestions.append(
            "Add contact details such as your email address, phone number, and professional profile links."
        )

    # Check for measurable achievements
    measurable_achievements = bool(
        re.search(r"\b\d+%|\b\d+\+|\b\d+\s*(users|projects|clients|records)\b", text_lower)
    )

    if not measurable_achievements:
        suggestions.append(
            "Add measurable achievements wherever possible, such as percentages, project results, users, or performance improvements."
        )

    if not suggestions:
        suggestions.append(
            "Your resume contains several useful sections. Continue improving it with measurable project achievements and job-specific keywords."
        )

    # ATS score calculation
    score_breakdown = {
        "Contact Information": 10 if sections["Contact Information"] else 0,
        "Education": 15 if sections["Education"] else 0,
        "Technical Skills": 20 if found_skills else 0,
        "Projects": 20 if sections["Projects"] else 0,
        "Experience": 15 if sections["Experience"] else 0,
        "Resume Length": 10 if 150 <= word_count <= 1000 else 5 if word_count > 0 else 0,
        "Measurable Achievements": 10 if measurable_achievements else 0,
    }

    ats_score = sum(score_breakdown.values())

    # General keyword information
    keyword_analysis = {
        "total_keywords_found": len(found_skills),
        "keywords_found": found_skills,
        "recommended_keywords": [
            skill for skill in TECHNICAL_SKILLS if skill not in found_skills
        ][:10],
    }

    return {
        "skills": found_skills,
        "total_skills": len(found_skills),
        "word_count": word_count,
        "suggestions": suggestions,
        "ats_score": ats_score,
        "score_breakdown": score_breakdown,
        "section_analysis": section_analysis,
        "keyword_analysis": keyword_analysis,
    }


def calculate_job_match(
    resume_skills: list[str],
    required_skills: list[str],
) -> dict:
    """Calculate compatibility between resume skills and job requirements."""

    resume_skill_set = {
        skill.strip().lower()
        for skill in resume_skills
        if skill.strip()
    }

    required_skill_set = {
        skill.strip().lower()
        for skill in required_skills
        if skill.strip()
    }

    matched_skills = sorted(
        resume_skill_set.intersection(required_skill_set)
    )

    missing_skills = sorted(
        required_skill_set - resume_skill_set
    )

    if not required_skill_set:
        match_percentage = 0
    else:
        match_percentage = round(
            (len(matched_skills) / len(required_skill_set)) * 100
        )

    return {
        "match_percentage": match_percentage,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
    }


def generate_skill_gap_analysis(
    resume_skills: list[str],
    required_skills: list[str],
) -> dict:
    """Identify missing job skills and suggest improvements."""

    resume_skill_set = {
        skill.strip().lower()
        for skill in resume_skills
        if skill.strip()
    }

    matched_skills = [
        skill.strip()
        for skill in required_skills
        if skill.strip().lower() in resume_skill_set
    ]

    missing_skills = [
        skill.strip()
        for skill in required_skills
        if skill.strip()
        and skill.strip().lower() not in resume_skill_set
    ]

    learning_recommendations = {
        "python": "Practice Python fundamentals, functions, OOP, and problem-solving.",
        "fastapi": "Learn FastAPI, REST API development, routing, and database integration.",
        "sql": "Practice SQL queries, joins, filtering, and database design.",
        "git": "Learn Git commands, branching, commits, and GitHub workflows.",
        "html": "Learn HTML structure, semantic elements, and forms.",
        "css": "Practice CSS layouts, Flexbox, Grid, and responsive design.",
        "javascript": "Study JavaScript fundamentals, ES6, and DOM manipulation.",
        "react": "Learn React components, props, state, and hooks.",
        "machine learning": "Study supervised learning, unsupervised learning, and model evaluation.",
        "numpy": "Practice NumPy arrays, indexing, and numerical operations.",
        "pandas": "Learn Pandas DataFrames, data cleaning, and data analysis.",
    }

    recommendations = [
        {
            "skill": skill,
            "recommendation": learning_recommendations.get(
                skill.lower(),
                f"Study the fundamentals of {skill} and build a practical project using it.",
            ),
        }
        for skill in missing_skills
    ]

    total_required = len(required_skills)

    match_percentage = (
        round((len(matched_skills) / total_required) * 100)
        if total_required > 0
        else 0
    )

    return {
        "match_percentage": match_percentage,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "learning_recommendations": recommendations,
    }


def analyze_job_description(resume_text: str, job_description: str) -> dict:
    """Compare a resume against a pasted job description."""

    resume_skills = find_skills(resume_text)
    job_skills = find_skills(job_description)

    skill_match = calculate_job_match(resume_skills, job_skills)

    resume_lower = resume_text.lower()
    job_lower = job_description.lower()

    # Extract additional meaningful keywords from the job description.
    stop_words = {
        "the", "and", "for", "with", "you", "your", "are", "our",
        "will", "this", "that", "from", "have", "has", "who", "what",
        "when", "where", "how", "their", "they", "them", "about",
        "into", "using", "used", "work", "working", "role", "team",
        "job", "candidate", "required", "requirements", "responsibilities",
        "skills", "ability", "strong", "good", "excellent", "knowledge",
        "experience", "years", "plus", "preferred", "must", "need",
    }

    job_words = re.findall(r"\b[a-zA-Z][a-zA-Z+#.]{2,}\b", job_lower)

    keywords = sorted({
        word for word in job_words
        if word not in stop_words
    })

    matched_keywords = [
        keyword for keyword in keywords
        if re.search(r"\b" + re.escape(keyword) + r"\b", resume_lower)
    ]

    missing_keywords = [
        keyword for keyword in keywords
        if keyword not in matched_keywords
    ]

    keyword_match_percentage = (
        round((len(matched_keywords) / len(keywords)) * 100)
        if keywords
        else 0
    )

    # Combined score: technical skill match + keyword overlap
    overall_match = round(
        (skill_match["match_percentage"] * 0.7)
        + (keyword_match_percentage * 0.3)
    )

    recommendations = []

    if skill_match["missing_skills"]:
        recommendations.append(
            "Consider learning or demonstrating the missing technical skills that are relevant to this role."
        )

    if missing_keywords:
        recommendations.append(
            "Where accurate, incorporate relevant job-description keywords into your resume, especially in projects and experience."
        )

    if overall_match < 50:
        recommendations.append(
            "Your resume currently has limited overlap with this job description. Review the role requirements and tailor your resume."
        )
    elif overall_match < 75:
        recommendations.append(
            "Your resume has a moderate match. Strengthen relevant projects and clearly demonstrate your experience with the required technologies."
        )
    else:
        recommendations.append(
            "Your resume shows a strong keyword and skill overlap with this job description. Review it for accuracy and tailor your achievements."
        )

    return {
        "match_percentage": overall_match,
        "skill_match_percentage": skill_match["match_percentage"],
        "keyword_match_percentage": keyword_match_percentage,
        "matched_skills": skill_match["matched_skills"],
        "missing_skills": skill_match["missing_skills"],
        "matched_keywords": matched_keywords[:30],
        "missing_keywords": missing_keywords[:30],
        "recommendations": recommendations,
    }
