
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const emptyEducation = {
  degree: "",
  institution: "",
  year: "",
  grade: "",
};

const emptyProject = {
  title: "",
  description: "",
  technologies: "",
  link: "",
};

const emptyExperience = {
  role: "",
  company: "",
  duration: "",
  description: "",
};

function ResumeBuilder() {
  const navigate = useNavigate();

  const [personal, setPersonal] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    summary: "",
  });

  const [education, setEducation] = useState([{ ...emptyEducation }]);
  const [projects, setProjects] = useState([{ ...emptyProject }]);
  const [experience, setExperience] = useState([]);
  const [skills, setSkills] = useState("");
  const [certifications, setCertifications] = useState("");

  const [summaryCareerGoal, setSummaryCareerGoal] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryMessage, setSummaryMessage] = useState("");

  const [projectLoading, setProjectLoading] = useState({});
  const [projectMessages, setProjectMessages] = useState({});

  const [bulletText, setBulletText] = useState("");
  const [bulletTargetRole, setBulletTargetRole] = useState("Software Developer");
  const [bulletLoading, setBulletLoading] = useState(false);
  const [bulletMessage, setBulletMessage] = useState("");
  const [improvedBullet, setImprovedBullet] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("0");

  const getAIErrorMessage = (error) => {
    if (error.response?.status === 401) {
      return "Your login session may have expired. Please log in again.";
    }

    if (error.response?.status === 422) {
      return "Please complete the required fields with enough detail.";
    }

    if (error.response?.status === 503) {
      return error.response?.data?.detail || "AI service is not configured.";
    }

    if (error.response?.status === 502) {
      return "AI generation failed. Please check the backend AI configuration.";
    }

    return error.response?.data?.detail || "Something went wrong. Please try again.";
  };

  const updatePersonal = (field, value) => {
    setPersonal((prev) => ({ ...prev, [field]: value }));
  };

  const updateEducation = (index, field, value) => {
    setEducation((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const updateProject = (index, field, value) => {
    setProjects((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const updateExperience = (index, field, value) => {
    setExperience((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addEducation = () =>
    setEducation((prev) => [...prev, { ...emptyEducation }]);

  const addProject = () =>
    setProjects((prev) => [...prev, { ...emptyProject }]);

  const addExperience = () =>
    setExperience((prev) => [...prev, { ...emptyExperience }]);

  const removeEducation = (index) =>
    setEducation((prev) => prev.filter((_, i) => i !== index));

  const removeProject = (index) =>
    setProjects((prev) => prev.filter((_, i) => i !== index));

  const removeExperience = (index) =>
    setExperience((prev) => prev.filter((_, i) => i !== index));

  const handlePrint = () => window.print();

  // AI Professional Summary
  const generateSummary = async () => {
    setSummaryLoading(true);
    setSummaryMessage("");

    try {
      const educationText = education
        .filter((item) => item.degree || item.institution)
        .map((item) => `${item.degree} - ${item.institution} (${item.year})`)
        .join("; ");

      const experienceText = experience.length
        ? experience
          .map((item) => `${item.role} at ${item.company}: ${item.description}`)
          .join("; ")
        : "Fresher";

      const response = await api.post("/ai-resume/professional-summary", {
        skills,
        education: educationText || "Education details not provided",
        experience: experienceText,
        career_goal:
          summaryCareerGoal ||
          personal.title ||
          "Entry-level software development role",
      });

      updatePersonal("summary", response.data.generated_content);
      setSummaryMessage("Summary generated and added to your resume.");
    } catch (error) {
      setSummaryMessage(getAIErrorMessage(error));
    } finally {
      setSummaryLoading(false);
    }
  };

  // AI Project Description
  const generateProjectDescription = async (index) => {
    const project = projects[index];

    setProjectLoading((prev) => ({ ...prev, [index]: true }));
    setProjectMessages((prev) => ({ ...prev, [index]: "" }));

    try {
      const response = await api.post("/ai-resume/project-description", {
        project_name: project.title,
        technologies: project.technologies,
        project_details: project.description,
      });

      updateProject(index, "description", response.data.generated_content);

      setProjectMessages((prev) => ({
        ...prev,
        [index]: "Project description generated and added.",
      }));
    } catch (error) {
      setProjectMessages((prev) => ({
        ...prev,
        [index]: getAIErrorMessage(error),
      }));
    } finally {
      setProjectLoading((prev) => ({ ...prev, [index]: false }));
    }
  };

  // AI Bullet Point Improver
  const improveBulletPoint = async () => {
    setBulletLoading(true);
    setBulletMessage("");
    setImprovedBullet("");

    try {
      const response = await api.post("/ai-resume/improve-bullet", {
        bullet_point: bulletText,
        target_role: bulletTargetRole || "Software Developer",
      });

      setImprovedBullet(response.data.generated_content);
      setBulletMessage("Improved bullet point is ready. Review it before adding it.");
    } catch (error) {
      setBulletMessage(getAIErrorMessage(error));
    } finally {
      setBulletLoading(false);
    }
  };

  const insertImprovedBullet = () => {
    const index = Number(selectedExperience);

    if (experience[index]) {
      const existing = experience[index].description.trim();

      updateExperience(
        index,
        "description",
        existing ? `${existing}\n${improvedBullet}` : improvedBullet
      );
    } else {
      setExperience((prev) => [
        ...prev,
        {
          ...emptyExperience,
          role: bulletTargetRole,
          description: improvedBullet,
        },
      ]);

      setSelectedExperience(String(experience.length));
    }

    setBulletText(improvedBullet);
    setBulletMessage("Improved bullet point added to your experience section.");
  };

  const renderField = (
    label,
    value,
    onChange,
    placeholder = "",
    type = "text"
  ) => (
    <div className="rb-field">
      <label>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );

  const renderTextarea = (
    label,
    value,
    onChange,
    placeholder = "",
    rows = 4
  ) => (
    <div className="rb-field">
      <label>{label}</label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );

  const sectionHeading = (number, title, description) => (
    <div className="rb-section-heading">
      <div className="rb-number">{number}</div>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );

  const hasResumeData =
    personal.name ||
    personal.summary ||
    skills ||
    education.some((e) => e.degree || e.institution) ||
    projects.some((p) => p.title || p.description) ||
    experience.some((e) => e.role || e.company) ||
    certifications;

  return (
    <div className="career-resume-page">
      <style>{`
        .career-resume-page {
          min-height: 100vh;
          padding: 30px;
          background: #080e1d;
          color: #e5e7eb;
          font-family: Inter, Arial, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .career-resume-page * {
          box-sizing: border-box;
        }

        .career-resume-page .rb-glow {
          position: fixed;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          filter: blur(130px);
          opacity: .15;
          pointer-events: none;
          z-index: 0;
        }

        .career-resume-page .rb-glow-blue {
          background: #2563eb;
          top: -150px;
          left: -120px;
        }

        .career-resume-page .rb-glow-purple {
          background: #9333ea;
          right: -150px;
          bottom: -100px;
        }

        .career-resume-page .rb-container {
          max-width: 1550px;
          margin: auto;
          position: relative;
          z-index: 1;
        }

        .career-resume-page .rb-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          padding: 16px 22px;
          border: 1px solid rgba(148,163,184,.16);
          border-radius: 17px;
          background: rgba(17,27,48,.88);
          margin-bottom: 25px;
        }

        .career-resume-page .rb-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .career-resume-page .rb-logo {
          width: 43px;
          height: 43px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          font-weight: 900;
          font-size: 17px;
          color: white;
          background: linear-gradient(135deg,#2563eb,#9333ea);
          box-shadow: 0 8px 25px rgba(59,130,246,.25);
        }

        .career-resume-page .rb-brand h1 {
          font-size: 18px;
          margin: 0;
          color: white;
          font-weight: 800;
        }

        .career-resume-page .rb-brand p {
          font-size: 10px;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          margin: 4px 0 0;
          color: #94a3b8;
        }

        .career-resume-page .rb-top-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .career-resume-page button {
          cursor: pointer;
          font-family: inherit;
          transition: .2s ease;
        }

        .career-resume-page button:disabled {
          cursor: not-allowed;
          opacity: .55;
        }

        .career-resume-page .rb-btn {
          border: 1px solid transparent;
          border-radius: 10px;
          padding: 11px 16px;
          font-size: 13px;
          font-weight: 700;
        }

        .career-resume-page .rb-primary {
          color: white;
          background: linear-gradient(110deg,#2563eb,#7c3aed);
          box-shadow: 0 7px 20px rgba(37,99,235,.2);
        }

        .career-resume-page .rb-primary:hover {
          transform: translateY(-2px);
          filter: brightness(1.12);
        }

        .career-resume-page .rb-secondary {
          background: rgba(30,41,59,.8);
          color: #cbd5e1;
          border-color: #334155;
        }

        .career-resume-page .rb-secondary:hover {
          border-color: #60a5fa;
          color: white;
        }

        .career-resume-page .rb-danger {
          color: #fca5a5;
          background: rgba(127,29,29,.2);
          border-color: rgba(248,113,113,.2);
          padding: 7px 11px;
          border-radius: 8px;
          font-size: 12px;
        }

        .career-resume-page .rb-hero {
          margin: 30px 0;
        }

        .career-resume-page .rb-eyebrow {
          color: #60a5fa;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 800;
          text-transform: uppercase;
        }

        .career-resume-page .rb-hero h2 {
          font-size: clamp(27px,4vw,38px);
          color: white;
          margin: 10px 0;
          letter-spacing: -1px;
        }

        .career-resume-page .rb-hero h2 span {
          background: linear-gradient(90deg,#60a5fa,#c084fc);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .career-resume-page .rb-hero p {
          color: #94a3b8;
          line-height: 1.7;
          max-width: 720px;
          font-size: 14px;
        }

        .career-resume-page .rb-workspace {
          display: grid;
          grid-template-columns: minmax(0,1.05fr) minmax(0,.95fr);
          gap: 24px;
          align-items: start;
        }

        .career-resume-page .rb-form-column {
          display: flex;
          flex-direction: column;
          gap: 18px;
          min-width: 0;
        }

        .career-resume-page .rb-panel {
          background: rgba(17,27,48,.94);
          border: 1px solid rgba(148,163,184,.16);
          border-radius: 17px;
          padding: 23px;
          box-shadow: 0 15px 35px rgba(0,0,0,.15);
        }

        .career-resume-page .rb-section-heading {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 22px;
        }

        .career-resume-page .rb-number {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: linear-gradient(135deg,rgba(37,99,235,.25),rgba(147,51,234,.25));
          color: #93c5fd;
          border: 1px solid rgba(96,165,250,.25);
          font-weight: 800;
        }

        .career-resume-page .rb-section-heading h2 {
          margin: 0;
          font-size: 16px;
          color: #f8fafc;
          font-weight: 750;
        }

        .career-resume-page .rb-section-heading p {
          margin: 4px 0 0;
          color: #94a3b8;
          font-size: 11px;
        }

        .career-resume-page .rb-field {
          margin-bottom: 15px;
          min-width: 0;
        }

        .career-resume-page .rb-field label {
          display: block;
          color: #cbd5e1;
          font-size: 12px;
          font-weight: 650;
          margin-bottom: 7px;
        }

        .career-resume-page .rb-field input,
        .career-resume-page .rb-field textarea,
        .career-resume-page .rb-field select {
          width: 100%;
          padding: 12px 13px;
          border-radius: 9px;
          background: #091224;
          border: 1px solid #334155;
          color: white;
          font-family: inherit;
          font-size: 13px;
          outline: none;
          resize: vertical;
          transition: .2s;
        }

        .career-resume-page .rb-field input::placeholder,
        .career-resume-page .rb-field textarea::placeholder {
          color: #64748b;
        }

        .career-resume-page .rb-field input:focus,
        .career-resume-page .rb-field textarea:focus,
        .career-resume-page .rb-field select:focus {
          border-color: #60a5fa;
          box-shadow: 0 0 0 3px rgba(59,130,246,.14);
        }

        .career-resume-page .rb-grid-two {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .career-resume-page .rb-entry {
          padding: 16px;
          margin-bottom: 14px;
          border: 1px solid #334155;
          border-radius: 12px;
          background: rgba(9,18,36,.65);
        }

        .career-resume-page .rb-entry-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
          gap: 10px;
        }

        .career-resume-page .rb-entry-top strong {
          color: #bfdbfe;
          font-size: 13px;
        }

        .career-resume-page .rb-ai-panel {
          border: 1px solid rgba(96,165,250,.25);
          border-radius: 13px;
          padding: 17px;
          background: linear-gradient(135deg,rgba(37,99,235,.10),rgba(147,51,234,.09));
          margin-top: 12px;
        }

        .career-resume-page .rb-ai-title {
          color: #bfdbfe;
          font-size: 13px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .career-resume-page .rb-help {
          font-size: 11px;
          color: #94a3b8;
          line-height: 1.6;
          margin-top: 8px;
        }

        .career-resume-page .rb-message {
          font-size: 12px;
          line-height: 1.5;
          margin: 12px 0 0;
          color: #86efac;
        }

        .career-resume-page .rb-message.error {
          color: #fca5a5;
        }

        .career-resume-page .rb-preview-column {
          min-width: 0;
          position: sticky;
          top: 15px;
        }

        .career-resume-page .rb-preview-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 14px;
        }

        .career-resume-page .rb-preview-header h2 {
          color: white;
          font-size: 17px;
          margin: 0;
        }

        .career-resume-page .rb-preview-label {
          color: #93c5fd;
          background: rgba(37,99,235,.12);
          border: 1px solid rgba(96,165,250,.2);
          border-radius: 30px;
          padding: 6px 10px;
          font-size: 10px;
          font-weight: 700;
        }

        .career-resume-page .resume-preview {
          background: white;
          color: #111827;
          padding: 38px;
          min-height: 900px;
          border-radius: 7px;
          box-shadow: 0 20px 55px rgba(0,0,0,.35);
          overflow-wrap: anywhere;
          font-family: Arial, sans-serif;
        }

        .career-resume-page .preview-section {
          margin-top: 25px;
          break-inside: avoid;
        }

        .career-resume-page .preview-section h3 {
          color: #3730a3;
          border-bottom: 2px solid #4f46e5;
          padding-bottom: 6px;
          margin-bottom: 12px;
          text-transform: uppercase;
          font-size: 13px;
          letter-spacing: 1px;
        }

        .career-resume-page .rb-empty-preview {
          text-align: center;
          padding-top: 150px;
          color: #9ca3af;
        }

        .career-resume-page .rb-footer {
          text-align: center;
          color: #64748b;
          font-size: 11px;
          padding: 25px 0 5px;
        }

        @media(max-width:1050px) {
          .career-resume-page .rb-workspace {
            grid-template-columns: 1fr;
          }

          .career-resume-page .rb-preview-column {
            position: static;
          }
        }

        @media(max-width:600px) {
          .career-resume-page {
            padding: 14px;
          }

          .career-resume-page .rb-panel {
            padding: 16px;
          }

          .career-resume-page .rb-grid-two {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .career-resume-page .resume-preview {
            padding: 22px;
          }

          .career-resume-page .rb-topbar {
            padding: 13px;
          }
        }

        @media print {
          body {
            background: white !important;
          }

          .career-resume-page {
            background: white !important;
            color: black !important;
            padding: 0 !important;
            min-height: auto !important;
          }

          .career-resume-page .no-print,
          .career-resume-page .rb-glow,
          .career-resume-page .rb-hero,
          .career-resume-page .rb-footer {
            display: none !important;
          }

          .career-resume-page .rb-container {
            max-width: none !important;
            margin: 0 !important;
          }

          .career-resume-page .rb-workspace {
            display: block !important;
          }

          .career-resume-page .rb-preview-column {
            position: static !important;
          }

          .career-resume-page .resume-preview {
            box-shadow: none !important;
            border-radius: 0 !important;
            padding: 10mm !important;
            min-height: auto !important;
            width: 100% !important;
          }

          .career-resume-page .preview-section {
            break-inside: avoid;
          }

          @page {
            size: A4;
            margin: 10mm;
          }
        }
      `}</style>

      <div className="rb-glow rb-glow-blue" />
      <div className="rb-glow rb-glow-purple" />

      <div className="rb-container">

        {/* Navigation */}
        <header className="rb-topbar no-print">
          <div className="rb-brand">
            <div className="rb-logo">CP</div>
            <div>
              <h1>Career<span style={{ color: "#60a5fa" }}>Pilot</span> AI</h1>
              <p>Career & Placement Assistant</p>
            </div>
          </div>

          <div className="rb-top-actions">
            <button
              className="rb-btn rb-secondary"
              onClick={() => navigate("/dashboard")}
            >
              ← Dashboard
            </button>

            <button className="rb-btn rb-primary" onClick={handlePrint}>
              ↓ Download / Save PDF
            </button>
          </div>
        </header>

        {/* Page heading */}
        <section className="rb-hero no-print">
          <div className="rb-eyebrow">✦ CAREERPILOT AI WORKSPACE</div>
          <h2>Build a Resume That <span>Gets Noticed.</span></h2>
          <p>
            Create a professional, placement-ready resume with intelligent
            writing assistance. Fill in your details and see your resume
            update instantly.
          </p>
        </section>

        <div className="rb-workspace">

          {/* FORM COLUMN */}
          <div className="rb-form-column no-print">

            {/* Personal Information */}
            <section className="rb-panel">
              {sectionHeading("01", "Personal Information", "Your professional identity and contact details")}

              {renderField("Full Name", personal.name, (v) => updatePersonal("name", v), "Your full name")}

              {renderField("Professional Title", personal.title, (v) => updatePersonal("title", v), "B.Tech CSE Student | Software Developer")}

              <div className="rb-grid-two">
                {renderField("Email Address", personal.email, (v) => updatePersonal("email", v), "you@example.com", "email")}
                {renderField("Phone Number", personal.phone, (v) => updatePersonal("phone", v), "+91 XXXXX XXXXX", "tel")}
              </div>

              {renderField("Location", personal.location, (v) => updatePersonal("location", v), "City, State")}
              {renderField("LinkedIn Profile", personal.linkedin, (v) => updatePersonal("linkedin", v), "LinkedIn profile URL")}
              {renderField("GitHub / Portfolio", personal.github, (v) => updatePersonal("github", v), "GitHub or portfolio URL")}

              {renderTextarea("Professional Summary", personal.summary, (v) => updatePersonal("summary", v), "Write 2–4 lines about your skills, goals and strengths.", 4)}

              <div className="rb-ai-panel">
                <div className="rb-ai-title">✦ AI Professional Summary Generator</div>

                {renderField("Target Role / Career Goal", summaryCareerGoal, setSummaryCareerGoal, "e.g. Python Developer, Frontend Developer")}

                <button
                  className="rb-btn rb-primary"
                  onClick={generateSummary}
                  disabled={summaryLoading}
                >
                  {summaryLoading ? "Generating..." : "✦ Generate Professional Summary"}
                </button>

                {summaryMessage && (
                  <p className={`rb-message ${summaryMessage.includes("added") ? "" : "error"}`} role="status">
                    {summaryMessage}
                  </p>
                )}

                <p className="rb-help">
                  Uses your skills, education and experience. Review the
                  generated content before submitting applications.
                </p>
              </div>
            </section>

            {/* Education */}
            <section className="rb-panel">
              {sectionHeading("02", "Education", "Add your academic qualifications")}

              {education.map((item, index) => (
                <div className="rb-entry" key={index}>
                  <div className="rb-entry-top">
                    <strong>Education {index + 1}</strong>
                    {education.length > 1 && (
                      <button className="rb-btn rb-danger" onClick={() => removeEducation(index)}>
                        Remove
                      </button>
                    )}
                  </div>

                  {renderField("Degree", item.degree, (v) => updateEducation(index, "degree", v), "B.Tech Computer Science")}

                  {renderField("Institution", item.institution, (v) => updateEducation(index, "institution", v), "College / University name")}

                  <div className="rb-grid-two">
                    {renderField("Year", item.year, (v) => updateEducation(index, "year", v), "2023 - 2027")}
                    {renderField("CGPA / Percentage", item.grade, (v) => updateEducation(index, "grade", v), "8.5 CGPA / 85%")}
                  </div>
                </div>
              ))}

              <button className="rb-btn rb-secondary" onClick={addEducation}>
                + Add Education
              </button>
            </section>

            {/* Skills */}
            <section className="rb-panel">
              {sectionHeading("03", "Technical Skills", "Highlight your technical strengths")}

              {renderTextarea("Skills", skills, setSkills, "Python, Java, C++, React, HTML, CSS, SQL, Git", 4)}

              <p className="rb-help">Separate skills using commas.</p>
            </section>

            {/* Projects */}
            <section className="rb-panel">
              {sectionHeading("04", "Projects", "Showcase your practical work and achievements")}

              {projects.map((item, index) => (
                <div className="rb-entry" key={index}>
                  <div className="rb-entry-top">
                    <strong>Project {index + 1}</strong>

                    {projects.length > 1 && (
                      <button className="rb-btn rb-danger" onClick={() => removeProject(index)}>
                        Remove
                      </button>
                    )}
                  </div>

                  {renderField("Project Title", item.title, (v) => updateProject(index, "title", v), "AI-Powered Career Assistant")}

                  {renderTextarea("Description", item.description, (v) => updateProject(index, "description", v), "Describe what the project does and your contribution.", 3)}

                  {renderField("Technologies Used", item.technologies, (v) => updateProject(index, "technologies", v), "React, FastAPI, PostgreSQL")}

                  <button
                    className="rb-btn rb-secondary"
                    onClick={() => generateProjectDescription(index)}
                    disabled={Boolean(projectLoading[index])}
                  >
                    {projectLoading[index] ? "Generating..." : "✦ Improve Description with AI"}
                  </button>

                  {projectMessages[index] && (
                    <p className={`rb-message ${projectMessages[index].includes("added") ? "" : "error"}`} role="status">
                      {projectMessages[index]}
                    </p>
                  )}

                  <p className="rb-help">
                    Enter your project details and technologies before
                    generating a description.
                  </p>

                  {renderField("Project Link", item.link, (v) => updateProject(index, "link", v), "GitHub repository URL")}
                </div>
              ))}

              <button className="rb-btn rb-secondary" onClick={addProject}>
                + Add Project
              </button>
            </section>

            {/* Experience */}
            <section className="rb-panel">
              {sectionHeading("05", "Experience / Internships", "Include internships, work and relevant experience")}

              {experience.map((item, index) => (
                <div className="rb-entry" key={index}>
                  <div className="rb-entry-top">
                    <strong>Experience {index + 1}</strong>
                    <button className="rb-btn rb-danger" onClick={() => removeExperience(index)}>
                      Remove
                    </button>
                  </div>

                  {renderField("Role", item.role, (v) => updateExperience(index, "role", v), "Software Development Intern")}
                  {renderField("Company", item.company, (v) => updateExperience(index, "company", v), "Company name")}
                  {renderField("Duration", item.duration, (v) => updateExperience(index, "duration", v), "June 2026 - August 2026")}
                  {renderTextarea("Description", item.description, (v) => updateExperience(index, "description", v), "Describe your responsibilities and achievements.", 3)}
                </div>
              ))}

              <button className="rb-btn rb-secondary" onClick={addExperience}>
                + Add Experience
              </button>
            </section>

            {/* Certifications */}
            <section className="rb-panel">
              {sectionHeading("06", "Certifications & Achievements", "Add credentials and accomplishments")}

              {renderTextarea(
                "Certifications",
                certifications,
                setCertifications,
                "Python Certification - Issuer\nSQL Certification - Issuer\nHackathon Achievement",
                5
              )}
            </section>

            {/* AI Bullet Improver */}
            <section className="rb-panel">
              {sectionHeading("07", "AI Bullet-Point Improver", "Make your resume descriptions clearer and stronger")}

              <p className="rb-help" style={{ marginBottom: 15 }}>
                Improve the wording of a responsibility or task without
                adding achievements that you did not actually accomplish.
              </p>

              {renderTextarea("Original Bullet Point / Responsibility", bulletText, setBulletText, "e.g. Worked on the frontend of a college project using React.", 3)}

              {renderField("Target Job Role", bulletTargetRole, setBulletTargetRole, "e.g. Frontend Developer")}

              {experience.length > 0 && (
                <div className="rb-field">
                  <label>Add the improved bullet to</label>
                  <select
                    value={selectedExperience}
                    onChange={(e) => setSelectedExperience(e.target.value)}
                  >
                    {experience.map((item, index) => (
                      <option key={index} value={String(index)}>
                        {item.role || `Experience ${index + 1}`}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                className="rb-btn rb-primary"
                onClick={improveBulletPoint}
                disabled={bulletLoading}
              >
                {bulletLoading ? "Improving..." : "✦ Improve Bullet Point"}
              </button>

              {bulletMessage && (
                <p className={`rb-message ${bulletMessage.includes("ready") || bulletMessage.includes("added") ? "" : "error"}`} role="status">
                  {bulletMessage}
                </p>
              )}

              {improvedBullet && (
                <div className="rb-ai-panel" style={{ marginTop: 16 }}>
                  <div className="rb-ai-title">AI Suggestion</div>
                  <p style={{ fontSize: 13, lineHeight: 1.7, whiteSpace: "pre-wrap", color: "#e2e8f0" }}>
                    {improvedBullet}
                  </p>

                  <button className="rb-btn rb-secondary" onClick={insertImprovedBullet}>
                    + Add to Experience
                  </button>
                </div>
              )}
            </section>

          </div>

          {/* LIVE PREVIEW */}
          <div className="rb-preview-column">
            <div className="rb-preview-header no-print">
              <div>
                <h2>Live Resume Preview</h2>
                <p style={{ color: "#94a3b8", fontSize: 11, marginTop: 5 }}>
                  Changes appear here automatically
                </p>
              </div>

              <span className="rb-preview-label">A4 DOCUMENT</span>
            </div>

            <div className="resume-preview">

              {/* Name and contact */}
              <div style={{
                textAlign: "center",
                borderBottom: "2px solid #3730a3",
                paddingBottom: 18,
              }}>
                <h1 style={{
                  fontSize: 28,
                  fontWeight: 800,
                  margin: "0 0 8px",
                  color: "#111827",
                }}>
                  {personal.name || "Your Name"}
                </h1>

                <p style={{
                  color: "#4f46e5",
                  fontWeight: 600,
                  margin: "0 0 10px",
                  fontSize: 14,
                }}>
                  {personal.title || "Professional Title"}
                </p>

                <div style={{ fontSize: 11, color: "#4b5563", lineHeight: 1.8 }}>
                  {personal.email && <span>{personal.email}</span>}
                  {personal.phone && <span> | {personal.phone}</span>}
                  {personal.location && <span> | {personal.location}</span>}

                  <br />

                  {personal.linkedin && <span>{personal.linkedin}</span>}
                  {personal.github && (
                    <span>
                      {personal.linkedin ? " | " : ""}
                      {personal.github}
                    </span>
                  )}
                </div>
              </div>

              {/* Summary */}
              {personal.summary && (
                <div className="preview-section">
                  <h3>Professional Summary</h3>
                  <p style={{
                    fontSize: 12,
                    lineHeight: 1.7,
                    whiteSpace: "pre-wrap",
                  }}>
                    {personal.summary}
                  </p>
                </div>
              )}

              {/* Education */}
              {education.some((e) => e.degree || e.institution) && (
                <div className="preview-section">
                  <h3>Education</h3>

                  {education.map((item, index) =>
                    (item.degree || item.institution) && (
                      <div key={index} style={{ marginBottom: 13 }}>
                        <div style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 10,
                        }}>
                          <strong style={{ fontSize: 13 }}>{item.degree}</strong>
                          <span style={{ fontSize: 11 }}>{item.year}</span>
                        </div>

                        <div style={{ fontSize: 12, marginTop: 4 }}>
                          {item.institution}
                        </div>

                        {item.grade && (
                          <div style={{ fontSize: 11, marginTop: 3 }}>
                            CGPA / Percentage: {item.grade}
                          </div>
                        )}
                      </div>
                    )
                  )}
                </div>
              )}

              {/* Skills */}
              {skills.trim() && (
                <div className="preview-section">
                  <h3>Technical Skills</h3>

                  <div style={{ fontSize: 12, lineHeight: 1.8 }}>
                    {skills.split(",").map((skill, index, array) => (
                      <span key={index}>
                        {skill.trim()}
                        {index < array.length - 1 ? " • " : ""}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {projects.some((p) => p.title || p.description) && (
                <div className="preview-section">
                  <h3>Projects</h3>

                  {projects.map((item, index) =>
                    (item.title || item.description) && (
                      <div key={index} style={{ marginBottom: 14 }}>
                        <strong style={{ fontSize: 13 }}>{item.title}</strong>

                        {item.description && (
                          <p style={{
                            fontSize: 12,
                            lineHeight: 1.6,
                            margin: "5px 0",
                            whiteSpace: "pre-wrap",
                          }}>
                            {item.description}
                          </p>
                        )}

                        {item.technologies && (
                          <p style={{ fontSize: 11, margin: "4px 0" }}>
                            <strong>Technologies:</strong> {item.technologies}
                          </p>
                        )}

                        {item.link && (
                          <p style={{ fontSize: 11, margin: "4px 0" }}>
                            <strong>Link:</strong> {item.link}
                          </p>
                        )}
                      </div>
                    )
                  )}
                </div>
              )}

              {/* Experience */}
              {experience.some((e) => e.role || e.company) && (
                <div className="preview-section">
                  <h3>Experience</h3>

                  {experience.map((item, index) =>
                    (item.role || item.company) && (
                      <div key={index} style={{ marginBottom: 14 }}>
                        <div style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 10,
                        }}>
                          <strong style={{ fontSize: 13 }}>{item.role}</strong>
                          <span style={{ fontSize: 11 }}>{item.duration}</span>
                        </div>

                        <div style={{ fontSize: 12, marginTop: 4 }}>
                          {item.company}
                        </div>

                        {item.description && (
                          <p style={{
                            fontSize: 12,
                            lineHeight: 1.6,
                            whiteSpace: "pre-wrap",
                          }}>
                            {item.description}
                          </p>
                        )}
                      </div>
                    )
                  )}
                </div>
              )}

              {/* Certifications */}
              {certifications.trim() && (
                <div className="preview-section">
                  <h3>Certifications & Achievements</h3>

                  <ul style={{
                    fontSize: 12,
                    lineHeight: 1.8,
                    paddingLeft: 20,
                  }}>
                    {certifications
                      .split("\n")
                      .filter((line) => line.trim())
                      .map((cert, index) => (
                        <li key={index}>{cert.trim()}</li>
                      ))}
                  </ul>
                </div>
              )}

              {/* Empty state */}
              {!hasResumeData && (
                <div className="rb-empty-preview">
                  <h3 style={{ color: "#64748b" }}>
                    Your resume preview will appear here
                  </h3>
                  <p style={{ fontSize: 12 }}>
                    Start filling in your details to build your resume.
                  </p>
                </div>
              )}

            </div>

            <div className="no-print" style={{ textAlign: "center", marginTop: 15 }}>
              <button className="rb-btn rb-primary" onClick={handlePrint}>
                ↓ Download / Print Resume PDF
              </button>
            </div>
          </div>

        </div>

        <footer className="rb-footer no-print">
          © {new Date().getFullYear()} CareerPilot AI · Build Your Future. Own Your Career.
        </footer>

      </div>
    </div>
  );
}

export default ResumeBuilder;
