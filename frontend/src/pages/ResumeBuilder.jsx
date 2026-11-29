
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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

  const updatePersonal = (field, value) => {
    setPersonal((prev) => ({
      ...prev,
      [field]: value,
    }));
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

  const handlePrint = () => {
    window.print();
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 13px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",
    background: "#ffffff",
    color: "#111827",
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: "#374151",
    marginBottom: "6px",
  };

  const sectionStyle = {
    background: "#ffffff",
    padding: "24px",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    marginBottom: "20px",
  };

  const headingStyle = {
    fontSize: "18px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "20px",
    borderBottom: "1px solid #e5e7eb",
    paddingBottom: "12px",
  };

  const buttonStyle = {
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: "600",
  };

  const secondaryButtonStyle = {
    background: "#f3f4f6",
    color: "#374151",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    padding: "8px 12px",
    cursor: "pointer",
    fontWeight: "500",
  };

  const removeButtonStyle = {
    background: "#fee2e2",
    color: "#b91c1c",
    border: "none",
    borderRadius: "7px",
    padding: "7px 11px",
    cursor: "pointer",
    fontWeight: "500",
  };

  const renderField = (label, value, onChange, placeholder = "") => (
    <div style={{ marginBottom: "15px" }}>
      <label style={labelStyle}>{label}</label>
      <input
        style={inputStyle}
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
    <div style={{ marginBottom: "15px" }}>
      <label style={labelStyle}>{label}</label>
      <textarea
        style={{ ...inputStyle, resize: "vertical" }}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );

  return (
    <div className="resume-builder-page">
      <style>{`
        .resume-builder-page {
          min-height: 100vh;
          background: #f3f4f6;
          padding: 30px;
          font-family: Arial, sans-serif;
          color: #111827;
        }

        .resume-builder-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 25px;
          align-items: start;
        }

        .resume-builder-page input:focus,
        .resume-builder-page textarea:focus {
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
        }

        .resume-preview {
          background: white;
          padding: 40px;
          min-height: 850px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          border-radius: 12px;
          overflow-wrap: anywhere;
        }

        .preview-section {
          margin-top: 25px;
        }

        .preview-section h3 {
          color: #3730a3;
          border-bottom: 2px solid #4f46e5;
          padding-bottom: 6px;
          margin-bottom: 12px;
          text-transform: uppercase;
          font-size: 14px;
          letter-spacing: 1px;
        }

        @media (max-width: 1000px) {
          .resume-builder-layout {
            grid-template-columns: 1fr;
          }
        }

        @media print {
          body {
            background: white !important;
          }

          .resume-builder-page {
            background: white !important;
            padding: 0 !important;
          }

          .no-print {
            display: none !important;
          }

          .resume-builder-layout {
            display: block !important;
          }

          .resume-preview {
            box-shadow: none !important;
            border-radius: 0 !important;
            padding: 15mm !important;
            min-height: auto !important;
            width: 100% !important;
          }

          @page {
            size: A4;
            margin: 10mm;
          }
        }
      `}</style>

      {/* Header */}
      <div
        className="no-print"
        style={{
          maxWidth: "1500px",
          margin: "0 auto 25px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "28px", fontWeight: "800", margin: 0 }}>
            Resume Builder
          </h1>
          <p style={{ color: "#6b7280", marginTop: "8px" }}>
            Create a professional, placement-ready resume.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            style={secondaryButtonStyle}
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>

          <button style={buttonStyle} onClick={handlePrint}>
            Print / Save PDF
          </button>
        </div>
      </div>

      <div className="resume-builder-layout" style={{ maxWidth: "1500px", margin: "0 auto" }}>
        {/* FORM */}
        <div className="no-print">
          {/* Personal Details */}
          <section style={sectionStyle}>
            <h2 style={headingStyle}>Personal Information</h2>

            {renderField("Full Name", personal.name, (v) =>
              updatePersonal("name", v), "Your full name")}

            {renderField("Professional Title", personal.title, (v) =>
              updatePersonal("title", v), "B.Tech CSE Student | Software Developer")}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
              {renderField("Email", personal.email, (v) =>
                updatePersonal("email", v), "you@example.com")}

              {renderField("Phone", personal.phone, (v) =>
                updatePersonal("phone", v), "+91 XXXXX XXXXX")}
            </div>

            {renderField("Location", personal.location, (v) =>
              updatePersonal("location", v), "City, State")}

            {renderField("LinkedIn", personal.linkedin, (v) =>
              updatePersonal("linkedin", v), "LinkedIn profile URL")}

            {renderField("GitHub / Portfolio", personal.github, (v) =>
              updatePersonal("github", v), "GitHub or portfolio URL")}

            {renderTextarea("Professional Summary", personal.summary, (v) =>
              updatePersonal("summary", v), "Write 2–4 lines about your skills, goals and strengths.", 4)}
          </section>

          {/* Education */}
          <section style={sectionStyle}>
            <h2 style={headingStyle}>Education</h2>

            {education.map((item, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #e5e7eb",
                  padding: "16px",
                  borderRadius: "10px",
                  marginBottom: "15px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <strong>Education {index + 1}</strong>

                  {education.length > 1 && (
                    <button
                      style={removeButtonStyle}
                      onClick={() => removeEducation(index)}
                    >
                      Remove
                    </button>
                  )}
                </div>

                {renderField("Degree", item.degree, (v) =>
                  updateEducation(index, "degree", v), "B.Tech Computer Science")}

                {renderField("Institution", item.institution, (v) =>
                  updateEducation(index, "institution", v), "College / University name")}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                  {renderField("Year", item.year, (v) =>
                    updateEducation(index, "year", v), "2023 - 2027")}

                  {renderField("CGPA / Percentage", item.grade, (v) =>
                    updateEducation(index, "grade", v), "8.5 CGPA / 85%")}
                </div>
              </div>
            ))}

            <button style={secondaryButtonStyle} onClick={addEducation}>
              + Add Education
            </button>
          </section>

          {/* Skills */}
          <section style={sectionStyle}>
            <h2 style={headingStyle}>Technical Skills</h2>

            {renderTextarea(
              "Skills",
              skills,
              setSkills,
              "Python, Java, C++, React, HTML, CSS, SQL, Git",
              4
            )}

            <p style={{ fontSize: "12px", color: "#6b7280" }}>
              Separate skills using commas.
            </p>
          </section>

          {/* Projects */}
          <section style={sectionStyle}>
            <h2 style={headingStyle}>Projects</h2>

            {projects.map((item, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #e5e7eb",
                  padding: "16px",
                  borderRadius: "10px",
                  marginBottom: "15px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <strong>Project {index + 1}</strong>

                  {projects.length > 1 && (
                    <button
                      style={removeButtonStyle}
                      onClick={() => removeProject(index)}
                    >
                      Remove
                    </button>
                  )}
                </div>

                {renderField("Project Title", item.title, (v) =>
                  updateProject(index, "title", v), "AI-Powered Career Assistant")}

                {renderTextarea("Description", item.description, (v) =>
                  updateProject(index, "description", v), "Describe what the project does and your contribution.", 3)}

                {renderField("Technologies Used", item.technologies, (v) =>
                  updateProject(index, "technologies", v), "React, FastAPI, PostgreSQL")}

                {renderField("Project Link", item.link, (v) =>
                  updateProject(index, "link", v), "GitHub repository URL")}
              </div>
            ))}

            <button style={secondaryButtonStyle} onClick={addProject}>
              + Add Project
            </button>
          </section>

          {/* Experience */}
          <section style={sectionStyle}>
            <h2 style={headingStyle}>Experience / Internships</h2>

            {experience.map((item, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #e5e7eb",
                  padding: "16px",
                  borderRadius: "10px",
                  marginBottom: "15px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <strong>Experience {index + 1}</strong>

                  <button
                    style={removeButtonStyle}
                    onClick={() => removeExperience(index)}
                  >
                    Remove
                  </button>
                </div>

                {renderField("Role", item.role, (v) =>
                  updateExperience(index, "role", v), "Software Development Intern")}

                {renderField("Company", item.company, (v) =>
                  updateExperience(index, "company", v), "Company name")}

                {renderField("Duration", item.duration, (v) =>
                  updateExperience(index, "duration", v), "June 2026 - August 2026")}

                {renderTextarea("Description", item.description, (v) =>
                  updateExperience(index, "description", v), "Describe your responsibilities and achievements.", 3)}
              </div>
            ))}

            <button style={secondaryButtonStyle} onClick={addExperience}>
              + Add Experience
            </button>
          </section>

          {/* Certifications */}
          <section style={sectionStyle}>
            <h2 style={headingStyle}>Certifications & Achievements</h2>

            {renderTextarea(
              "Certifications",
              certifications,
              setCertifications,
              "Python Certification - Issuer\nSQL Certification - Issuer\nHackathon Achievement",
              5
            )}
          </section>
        </div>

        {/* LIVE PREVIEW */}
        <div>
          <div
            className="no-print"
            style={{
              marginBottom: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2 style={{ fontSize: "20px", fontWeight: "700", margin: 0 }}>
              Live Resume Preview
            </h2>

            <button style={buttonStyle} onClick={handlePrint}>
              Download / Print PDF
            </button>
          </div>

          <div className="resume-preview">
            {/* Name */}
            <div style={{ textAlign: "center", borderBottom: "2px solid #3730a3", paddingBottom: "18px" }}>
              <h1 style={{ fontSize: "28px", fontWeight: "800", margin: "0 0 8px", color: "#111827" }}>
                {personal.name || "Your Name"}
              </h1>

              <p style={{ color: "#4f46e5", fontWeight: "600", margin: "0 0 10px" }}>
                {personal.title || "Professional Title"}
              </p>

              <div style={{ fontSize: "12px", color: "#4b5563", lineHeight: "1.8" }}>
                {personal.email && <span>{personal.email}</span>}
                {personal.phone && <span> | {personal.phone}</span>}
                {personal.location && <span> | {personal.location}</span>}
                <br />

                {personal.linkedin && (
                  <span>{personal.linkedin}</span>
                )}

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
                <p style={{ fontSize: "13px", lineHeight: "1.7", whiteSpace: "pre-wrap" }}>
                  {personal.summary}
                </p>
              </div>
            )}

            {/* Education */}
            {education.some((e) => e.degree || e.institution) && (
              <div className="preview-section">
                <h3>Education</h3>

                {education.map((item, index) => (
                  (item.degree || item.institution) && (
                    <div key={index} style={{ marginBottom: "15px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "10px" }}>
                        <strong style={{ fontSize: "14px" }}>
                          {item.degree}
                        </strong>

                        <span style={{ fontSize: "12px" }}>
                          {item.year}
                        </span>
                      </div>

                      <div style={{ fontSize: "13px", marginTop: "4px" }}>
                        {item.institution}
                      </div>

                      {item.grade && (
                        <div style={{ fontSize: "12px", marginTop: "3px" }}>
                          CGPA / Percentage: {item.grade}
                        </div>
                      )}
                    </div>
                  )
                ))}
              </div>
            )}

            {/* Skills */}
            {skills.trim() && (
              <div className="preview-section">
                <h3>Technical Skills</h3>

                <div style={{ fontSize: "13px", lineHeight: "1.8" }}>
                  {skills.split(",").map((skill, index) => (
                    <span key={index}>
                      {skill.trim()}
                      {index < skills.split(",").length - 1 ? " • " : ""}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {projects.some((p) => p.title || p.description) && (
              <div className="preview-section">
                <h3>Projects</h3>

                {projects.map((item, index) => (
                  (item.title || item.description) && (
                    <div key={index} style={{ marginBottom: "15px" }}>
                      <strong style={{ fontSize: "14px" }}>
                        {item.title}
                      </strong>

                      {item.description && (
                        <p style={{ fontSize: "13px", lineHeight: "1.6", margin: "5px 0" }}>
                          {item.description}
                        </p>
                      )}

                      {item.technologies && (
                        <p style={{ fontSize: "12px", margin: "4px 0" }}>
                          <strong>Technologies:</strong> {item.technologies}
                        </p>
                      )}

                      {item.link && (
                        <p style={{ fontSize: "12px", margin: "4px 0" }}>
                          <strong>Link:</strong> {item.link}
                        </p>
                      )}
                    </div>
                  )
                ))}
              </div>
            )}

            {/* Experience */}
            {experience.some((e) => e.role || e.company) && (
              <div className="preview-section">
                <h3>Experience</h3>

                {experience.map((item, index) => (
                  (item.role || item.company) && (
                    <div key={index} style={{ marginBottom: "15px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "10px" }}>
                        <strong style={{ fontSize: "14px" }}>
                          {item.role}
                        </strong>

                        <span style={{ fontSize: "12px" }}>
                          {item.duration}
                        </span>
                      </div>

                      <div style={{ fontSize: "13px", marginTop: "4px" }}>
                        {item.company}
                      </div>

                      {item.description && (
                        <p style={{ fontSize: "13px", lineHeight: "1.6", whiteSpace: "pre-wrap" }}>
                          {item.description}
                        </p>
                      )}
                    </div>
                  )
                ))}
              </div>
            )}

            {/* Certifications */}
            {certifications.trim() && (
              <div className="preview-section">
                <h3>Certifications & Achievements</h3>

                <ul style={{ fontSize: "13px", lineHeight: "1.8", paddingLeft: "20px" }}>
                  {certifications.split("\n").filter((line) => line.trim()).map((cert, index) => (
                    <li key={index}>{cert.trim()}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Empty State */}
            {!personal.name &&
              !personal.summary &&
              !skills &&
              !education.some((e) => e.degree || e.institution) &&
              !projects.some((p) => p.title || p.description) &&
              !experience.some((e) => e.role || e.company) &&
              !certifications && (
                <div style={{ textAlign: "center", marginTop: "100px", color: "#9ca3af" }}>
                  <h3>Your resume preview will appear here</h3>
                  <p>Fill in the details on the left to build your resume.</p>
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeBuilder;
