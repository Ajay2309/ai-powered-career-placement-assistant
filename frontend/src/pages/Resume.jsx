import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Resume() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [matching, setMatching] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const [resume, setResume] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [previousAnalysis, setPreviousAnalysis] = useState(null);

  const [jobDescription, setJobDescription] = useState("");
  const [jobMatch, setJobMatch] = useState(null);

  const getErrorMessage = (error, fallback) => {
    const detail = error.response?.data?.detail;

    if (Array.isArray(detail)) {
      return detail.map((item) => item.msg || "Validation error").join(", ");
    }

    if (typeof detail === "string") {
      return detail;
    }

    return fallback;
  };

  const showMessage = (text, type = "info") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setMessage("");
    setResume(null);

    // Keep the last completed score so it can be compared with the next upload.
    if (analysis?.ats_score !== undefined && analysis?.ats_score !== null) {
      setPreviousAnalysis(analysis);
    }

    setAnalysis(null);
    setJobMatch(null);

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setFile(null);
      showMessage("Please select a PDF file only.", "error");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setFile(null);
      showMessage("File size must be less than 5 MB.", "error");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
    showMessage("PDF selected successfully.", "success");
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      showMessage("Please select a PDF resume first.", "error");
      return;
    }

    setLoading(true);
    setMessage("");
    setResume(null);
    setAnalysis(null);
    setJobMatch(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await api.post("/resume/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResume(response.data);
      setFile(null);

      showMessage("Your resume has been uploaded successfully!", "success");
    } catch (error) {
      console.error("Resume upload error:", error.response?.data || error);

      showMessage(
        getErrorMessage(error, "Resume upload failed. Please try again."),
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!resume?.resume_id) {
      showMessage("Please upload your resume first.", "error");
      return;
    }

    setAnalyzing(true);

    // Preserve the current result when the user runs the analysis again.
    if (analysis?.ats_score !== undefined && analysis?.ats_score !== null) {
      setPreviousAnalysis(analysis);
    }

    setAnalysis(null);
    setJobMatch(null);
    setMessage("");

    try {
      const response = await api.get(
        `/resume/${resume.resume_id}/analysis`
      );

      setAnalysis(response.data);

      showMessage("Resume analysis completed successfully!", "success");
    } catch (error) {
      console.error("Resume analysis error:", error.response?.data || error);

      showMessage(
        getErrorMessage(error, "Resume analysis failed. Please try again."),
        "error"
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const handleJobMatch = async (e) => {
    e.preventDefault();

    if (!resume?.resume_id) {
      showMessage("Please upload and analyze your resume first.", "error");
      return;
    }

    if (jobDescription.trim().length < 20) {
      showMessage(
        "Please enter a job description with at least 20 characters.",
        "error"
      );
      return;
    }

    setMatching(true);
    setJobMatch(null);
    setMessage("");

    try {
      const response = await api.post(
        `/resume/${resume.resume_id}/match-job`,
        {
          job_description: jobDescription,
        }
      );

      setJobMatch(response.data);

      showMessage("Job matching completed successfully!", "success");
    } catch (error) {
      console.error("Job match error:", error.response?.data || error);

      showMessage(
        getErrorMessage(error, "Job matching failed. Please try again."),
        "error"
      );
    } finally {
      setMatching(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "text-emerald-300";
    if (score >= 60) return "text-blue-600";
    if (score >= 40) return "text-amber-300";
    return "text-red-600";
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Needs Improvement";
    return "Needs Significant Improvement";
  };

  const getProgressColor = (score) => {
    if (score >= 80) return "bg-emerald-500/100";
    if (score >= 60) return "bg-blue-500/100";
    if (score >= 40) return "bg-amber-500/100";
    return "bg-red-500/100";
  };

  // Suggest a practical resume section for each missing job keyword.
  const getSuggestedSection = (keyword) => {
    const value = String(keyword).toLowerCase();

    if (/communication|leadership|teamwork|collaboration|problem.solving|adaptability/.test(value)) {
      return "Soft Skills";
    }

    if (/intern|employment|client|customer|production|deployment|agile|scrum|worked/.test(value)) {
      return "Experience";
    }

    if (/project|develop|built|implemented|application|api|website|system|prototype/.test(value)) {
      return "Projects";
    }

    return "Technical Skills";
  };

  return (
    <div className="min-h-screen bg-[#080d1a] px-4 py-8 text-slate-100 md:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-white/[0.07] pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Resume ATS Optimization Dashboard
            </h1>

            <p className="text-slate-400 mt-2">
              Analyze your resume, check ATS compatibility, and match it with jobs.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="bg-[#1b2a43] hover:bg-[#263955] text-white px-5 py-2.5 rounded-lg transition"
          >
            Back to Dashboard
          </button>
        </div>

        {/* Upload Section */}
        <div className="bg-[#101a2c] rounded-2xl shadow-xl shadow-black/10 border border-white/[0.08] p-6 md:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white">
              Upload Your Resume
            </h2>

            <p className="text-slate-400 text-sm mt-2">
              Upload your resume in PDF format. Maximum file size is 5 MB.
            </p>
          </div>

          <form onSubmit={handleUpload}>
            <div className="border-2 border-dashed border-blue-400/30 rounded-2xl bg-blue-500/[0.07] p-8 text-center transition hover:border-blue-400/60">
              <div className="text-5xl mb-4">📄</div>

              <h3 className="text-lg font-semibold text-slate-100">
                Select Your Resume
              </h3>

              <p className="text-sm text-slate-400 mt-2 mb-5">
                Choose a PDF file from your computer.
              </p>

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                disabled={loading}
                className="block w-full max-w-md mx-auto text-sm text-slate-300
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-lg file:border-0
                  file:bg-blue-600 file:text-white
                  hover:file:bg-blue-700
                  disabled:opacity-50"
              />

              {file && (
                <div className="mt-5 text-sm text-emerald-300 font-medium">
                  Selected file: {file.name}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !file}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-500
                disabled:opacity-50 disabled:cursor-not-allowed
                text-white font-semibold py-3 rounded-lg transition"
            >
              {loading ? "Uploading Resume..." : "Upload Resume"}
            </button>
          </form>

          {/* Status Message */}
          {message && (
            <div
              className={`mt-5 p-4 rounded-lg text-sm font-medium ${
                messageType === "error"
                  ? "bg-red-500/10 text-red-300 border border-red-400/20"
                  : messageType === "success"
                  ? "bg-emerald-500/10 text-emerald-300 border border-emerald-400/20"
                  : "bg-blue-500/10 text-blue-300 border border-blue-400/20"
              }`}
            >
              {message}
            </div>
          )}
        </div>

        {/* Uploaded Resume */}
        {resume && (
          <div className="mt-8 bg-[#101a2c] rounded-2xl shadow-sm border border-emerald-400/20 p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-emerald-500/15 text-emerald-300 rounded-full w-11 h-11 flex items-center justify-center text-xl">
                ✓
              </div>

              <div>
                <h2 className="text-xl font-bold text-emerald-200">
                  Resume Uploaded Successfully
                </h2>

                <p className="text-sm text-slate-400">
                  Your resume is ready for analysis.
                </p>
              </div>
            </div>

            <div className="bg-[#142139] rounded-lg p-4 space-y-2">
              <p className="text-slate-300">
                <strong>File Name:</strong> {resume.file_name}
              </p>

              <p className="text-slate-300">
                <strong>Resume ID:</strong> {resume.resume_id}
              </p>
            </div>

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={analyzing}
              className="w-full mt-5 bg-purple-600 hover:bg-purple-500
                disabled:opacity-50 text-white font-semibold
                py-3 rounded-lg transition"
            >
              {analyzing ? "Analyzing Your Resume..." : "Analyze My Resume"}
            </button>
          </div>
        )}

        {/* Analysis Dashboard */}
        {analysis && (
          <div className="mt-10 space-y-6">

            {/* Dashboard Header */}
            <div>
              <h2 className="text-2xl font-bold text-white">
                Resume Analysis Dashboard
              </h2>

              <p className="text-slate-400 mt-2">
                Review your ATS score, resume sections, skills, and improvements.
              </p>
            </div>

            {/* ATS Score */}
            <div className="bg-[#101a2c] rounded-2xl border border-white/[0.08] shadow-sm p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                {/* Score Circle */}
                <div className="flex flex-col items-center justify-center">
                  <h3 className="text-lg font-bold text-slate-100 mb-5">
                    ATS Compatibility Score
                  </h3>

                  <div
                    className="w-48 h-48 rounded-full flex items-center justify-center"
                    style={{
                      background: `conic-gradient(
                        ${
                          (analysis.ats_score ?? 0) >= 80
                            ? "#22c55e"
                            : (analysis.ats_score ?? 0) >= 60
                            ? "#3b82f6"
                            : (analysis.ats_score ?? 0) >= 40
                            ? "#f59e0b"
                            : "#ef4444"
                        } ${(analysis.ats_score ?? 0) * 3.6}deg,
                        #e2e8f0 ${(analysis.ats_score ?? 0) * 3.6}deg
                      )`,
                    }}
                  >
                    <div className="w-36 h-36 rounded-full bg-[#101a2c] flex flex-col items-center justify-center shadow-inner">
                      <span
                        className={`text-5xl font-extrabold ${getScoreColor(
                          analysis.ats_score ?? 0
                        )}`}
                      >
                        {analysis.ats_score ?? 0}
                      </span>

                      <span className="text-slate-400 text-sm font-medium">
                        out of 100
                      </span>
                    </div>
                  </div>

                  <span
                    className={`mt-4 text-lg font-bold ${getScoreColor(
                      analysis.ats_score ?? 0
                    )}`}
                  >
                    {getScoreLabel(analysis.ats_score ?? 0)}
                  </span>

                  <p className="text-xs text-slate-400 text-center mt-2 max-w-xs">
                    This is an estimated score based on resume structure,
                    content, skills, and measurable achievements.
                  </p>
                </div>

                {/* Score Breakdown */}
                <div>
                  <h3 className="text-lg font-bold text-slate-100 mb-5">
                    Score Breakdown
                  </h3>

                  <div className="space-y-4">
                    {Object.entries(analysis.score_breakdown || {}).map(
                      ([category, points]) => {
                        const maximumPoints = {
                          "Contact Information": 10,
                          Education: 15,
                          "Technical Skills": 20,
                          Projects: 20,
                          Experience: 15,
                          "Resume Length": 10,
                          "Measurable Achievements": 10,
                        };

                        const max = maximumPoints[category] ?? 20;
                        const percentage = (points / max) * 100;

                        return (
                          <div key={category}>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm font-medium text-slate-300">
                                {category}
                              </span>

                              <span className="text-sm font-bold text-slate-100">
                                {points}/{max}
                              </span>
                            </div>

                            <div className="w-full bg-[#18263d] rounded-full h-2.5">
                              <div
                                className={`h-2.5 rounded-full transition-all ${getProgressColor(
                                  percentage
                                )}`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      }
                    )}
                  </div>
                </div>

              </div>
            </div>

            {/* Before-and-After ATS Score Comparison */}
            {previousAnalysis &&
              previousAnalysis.ats_score !== undefined &&
              previousAnalysis.ats_score !== null && (
                <div className="bg-[#101a2c] border border-white/[0.08] rounded-2xl shadow-sm p-6">
                  <div className="mb-5">
                    <h3 className="text-xl font-bold text-white">
                      Before-and-After ATS Score Comparison
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Compare your previous analyzed resume with the latest version.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                    <div className="rounded-xl bg-[#142139] border border-white/[0.08] p-5 text-center">
                      <p className="text-sm font-medium text-slate-300">
                        Previous Score
                      </p>
                      <p className="text-4xl font-bold text-slate-100 mt-2">
                        {previousAnalysis.ats_score}/100
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {previousAnalysis.file_name || "Previous resume"}
                      </p>
                    </div>

                    <div className="text-center">
                      <p className="text-sm font-medium text-slate-300">
                        Score Change
                      </p>
                      <p
                        className={`text-3xl font-extrabold mt-2 ${
                          (analysis.ats_score ?? 0) -
                            (previousAnalysis.ats_score ?? 0) > 0
                            ? "text-emerald-300"
                            : (analysis.ats_score ?? 0) -
                                (previousAnalysis.ats_score ?? 0) < 0
                            ? "text-red-600"
                            : "text-slate-300"
                        }`}
                      >
                        {(analysis.ats_score ?? 0) -
                          (previousAnalysis.ats_score ?? 0) > 0
                          ? "+"
                          : ""}
                        {(analysis.ats_score ?? 0) -
                          (previousAnalysis.ats_score ?? 0)}{" "}
                        points
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {(analysis.ats_score ?? 0) -
                          (previousAnalysis.ats_score ?? 0) > 0
                          ? "Improvement"
                          : (analysis.ats_score ?? 0) -
                              (previousAnalysis.ats_score ?? 0) < 0
                          ? "Score decreased"
                          : "No score change"}
                      </p>
                    </div>

                    <div className="rounded-xl bg-blue-500/10 border border-blue-400/20 p-5 text-center">
                      <p className="text-sm font-medium text-blue-300">
                        Latest Score
                      </p>
                      <p className="text-4xl font-bold text-blue-200 mt-2">
                        {analysis.ats_score ?? 0}/100
                      </p>
                      <p className="text-xs text-blue-300 mt-1">
                        {analysis.file_name || "Latest resume"}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 mt-4">
                    Comparison is available during this page session after you upload and analyze another resume.
                    Scores are estimates based on the current ATS scoring rules.
                  </p>
                </div>
              )}

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-blue-500/10 border border-blue-400/20 rounded-xl p-6">
                <p className="text-sm font-medium text-blue-300">
                  Total Technical Skills
                </p>

                <h3 className="text-4xl font-bold text-blue-200 mt-3">
                  {analysis.total_skills ?? analysis.skills?.length ?? 0}
                </h3>

                <p className="text-sm text-blue-300 mt-2">
                  Skills identified in your resume
                </p>
              </div>

              <div className="bg-emerald-500/10 border border-emerald-400/20 rounded-xl p-6">
                <p className="text-sm font-medium text-emerald-300">
                  Resume Word Count
                </p>

                <h3 className="text-4xl font-bold text-emerald-200 mt-3">
                  {analysis.word_count ?? 0}
                </h3>

                <p className="text-sm text-emerald-300 mt-2">
                  Total words extracted from your resume
                </p>
              </div>
            </div>

            {/* Resume Sections */}
            <div className="bg-[#101a2c] border border-white/[0.08] rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-white mb-5">
                Resume Section Analysis
              </h3>

              {Object.entries(analysis.section_analysis || {}).length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(analysis.section_analysis).map(
                    ([section, details]) => (
                      <div
                        key={section}
                        className={`flex items-center justify-between p-4 rounded-lg border ${
                          details.present
                            ? "bg-emerald-500/10 border-emerald-400/20"
                            : "bg-red-500/10 border-red-400/20"
                        }`}
                      >
                        <span className="font-medium text-slate-100">
                          {section}
                        </span>

                        <span
                          className={`text-sm font-bold ${
                            details.present
                              ? "text-emerald-300"
                              : "text-red-300"
                          }`}
                        >
                          {details.present ? "✓ Present" : "✗ Missing"}
                        </span>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p className="text-slate-400">
                  Section analysis is not available.
                </p>
              )}
            </div>

            {/* Technical Skills */}
            <div className="bg-[#101a2c] border border-white/[0.08] rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-white mb-4">
                Technical Skills
              </h3>

              {analysis.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {analysis.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-blue-500/15 text-blue-200 px-4 py-2 rounded-full text-sm font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">
                  No technical skills were detected in your resume.
                </p>
              )}
            </div>

            {/* Keyword Analysis */}
            <div className="bg-[#101a2c] border border-white/[0.08] rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-white mb-4">
                Keyword Analysis
              </h3>

              {analysis.keyword_analysis?.keywords_found?.length > 0 ? (
                <>
                  <p className="text-sm text-slate-400 mb-4">
                    {analysis.keyword_analysis.total_keywords_found ?? 0} technical
                    keywords detected.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {analysis.keyword_analysis.keywords_found.map((keyword) => (
                      <span
                        key={keyword}
                        className="bg-purple-500/15 text-purple-200 px-3 py-1.5 rounded-full text-sm font-medium"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-slate-400">
                  No keywords were detected.
                </p>
              )}

              {analysis.keyword_analysis?.recommended_keywords?.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold text-slate-100 mb-3">
                    Other Skills You May Want to Include
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {analysis.keyword_analysis.recommended_keywords.map(
                      (keyword) => (
                        <span
                          key={keyword}
                          className="bg-[#18263d] text-slate-300 px-3 py-1.5 rounded-full text-sm"
                        >
                          {keyword}
                        </span>
                      )
                    )}
                  </div>

                  <p className="text-xs text-slate-400 mt-3">
                    Only add skills that you genuinely know or have practiced.
                  </p>
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div className="bg-amber-500/10 border border-amber-400/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-amber-200 mb-4">
                Resume Improvement Suggestions
              </h3>

              {analysis.suggestions?.length > 0 ? (
                <div className="space-y-4">
                  {analysis.suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span
                        className="bg-amber-500/15 text-amber-200 w-7 h-7 flex items-center justify-center rounded-full font-bold shrink-0"
                      >
                        {index + 1}
                      </span>

                      <p className="text-slate-300 pt-1">{suggestion}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-300">
                  No additional improvement suggestions are available.
                </p>
              )}
            </div>

            {/* Summary */}
            <div className="bg-[#0c1425] text-white rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">
                Analysis Summary
              </h3>

              <p className="text-slate-300 leading-relaxed">
                Your resume contains {analysis.word_count ?? 0} words and{" "}
                {analysis.total_skills ?? analysis.skills?.length ?? 0} detected
                technical skills. Your estimated ATS score is{" "}
                {analysis.ats_score ?? 0}/100. Review the score breakdown and
                suggestions to strengthen your resume.
              </p>
            </div>

            {/* Job Description Matcher */}
            <div className="bg-[#101a2c] border border-white/[0.08] rounded-2xl shadow-sm p-6 md:p-8">
              <h2 className="text-2xl font-bold text-white mb-2">
                Match Resume With a Job Description
              </h2>

              <p className="text-slate-400 mb-6">
                Paste a job description to see how closely your resume matches
                its requirements.
              </p>

              <form onSubmit={handleJobMatch}>
                <label
                  htmlFor="jobDescription"
                  className="block text-sm font-semibold text-slate-300 mb-2"
                >
                  Job Description
                </label>

                <textarea
                  id="jobDescription"
                  value={jobDescription}
                  onChange={(e) => {
                    setJobDescription(e.target.value);
                    setJobMatch(null);
                  }}
                  rows={8}
                  maxLength={15000}
                  placeholder="Paste the job description here..."
                  className="w-full border border-white/10 rounded-xl p-4 focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 outline-none resize-y"
                />

                <div className="flex justify-between text-xs text-slate-400 mt-2">
                  <span>Minimum 20 characters</span>
                  <span>{jobDescription.length}/15000</span>
                </div>

                <button
                  type="submit"
                  disabled={matching || jobDescription.trim().length < 20}
                  className="w-full mt-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500
                    disabled:opacity-50 disabled:cursor-not-allowed
                    text-white font-semibold py-3 rounded-lg transition"
                >
                  {matching ? "Matching Resume..." : "Match With Job"}
                </button>
              </form>

              {/* Job Match Results */}
              {jobMatch && (
                <div className="mt-8 border-t border-white/[0.08] pt-8 space-y-6">

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-indigo-500/10 border border-indigo-400/20 rounded-xl p-5 text-center">
                      <p className="text-indigo-300 text-sm font-medium">
                        Overall Match
                      </p>

                      <p className="text-4xl font-bold text-indigo-200 mt-2">
                        {jobMatch.match_percentage}%
                      </p>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-400/20 rounded-xl p-5 text-center">
                      <p className="text-blue-300 text-sm font-medium">
                        Skill Match
                      </p>

                      <p className="text-4xl font-bold text-blue-200 mt-2">
                        {jobMatch.skill_match_percentage}%
                      </p>
                    </div>

                    <div className="bg-purple-500/10 border border-purple-400/20 rounded-xl p-5 text-center">
                      <p className="text-purple-300 text-sm font-medium">
                        Keyword Match
                      </p>

                      <p className="text-4xl font-bold text-purple-200 mt-2">
                        {jobMatch.keyword_match_percentage}%
                      </p>
                    </div>
                  </div>

                  {/* Matched Skills */}
                  <div>
                    <h3 className="text-lg font-bold text-emerald-200 mb-3">
                      Matched Skills ({jobMatch.matched_skills?.length ?? 0})
                    </h3>

                    {jobMatch.matched_skills?.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {jobMatch.matched_skills.map((skill) => (
                          <span
                            key={skill}
                            className="bg-emerald-500/15 text-emerald-200 px-3 py-2 rounded-full text-sm font-medium"
                          >
                            ✓ {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-slate-400">
                        No matching skills were found.
                      </p>
                    )}
                  </div>

                  {/* Missing Skills */}
                  <div>
                    <h3 className="text-lg font-bold text-red-200 mb-3">
                      Missing Skills ({jobMatch.missing_skills?.length ?? 0})
                    </h3>

                    {jobMatch.missing_skills?.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {jobMatch.missing_skills.map((skill) => (
                          <span
                            key={skill}
                            className="bg-red-500/15 text-red-200 px-3 py-2 rounded-full text-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-emerald-300">
                        Your resume contains all detected technical skills from
                        this job description.
                      </p>
                    )}
                  </div>

                  {/* Matched Keywords */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 mb-3">
                      Matched Keywords
                    </h3>

                    {jobMatch.matched_keywords?.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {jobMatch.matched_keywords.map((keyword) => (
                          <span
                            key={keyword}
                            className="bg-emerald-500/15 text-emerald-200 px-3 py-1.5 rounded-full text-sm"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-slate-400">
                        No matching keywords were found.
                      </p>
                    )}
                  </div>

                  {/* Missing Keywords */}
                  <div>
                    <h3 className="text-lg font-bold text-orange-200 mb-3">
                      Missing Keywords
                    </h3>

                    {jobMatch.missing_keywords?.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {jobMatch.missing_keywords.map((keyword) => (
                          <span
                            key={keyword}
                            className="bg-orange-500/15 text-orange-200 px-3 py-1.5 rounded-full text-sm"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-emerald-300">
                        No missing keywords detected.
                      </p>
                    )}
                  </div>

                  {/* ATS Keyword Optimization Assistant */}
                  <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
                      <div>
                        <h3 className="text-xl font-bold text-indigo-100">
                          ATS Keyword Optimization Assistant
                        </h3>
                        <p className="text-sm text-indigo-200 mt-1">
                          See how closely your resume matches the important keywords in this job description.
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#101a2c] border border-indigo-400/20 px-5 py-3 text-center shrink-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-300">
                          Keyword Optimization Score
                        </p>
                        <p className="text-3xl font-extrabold text-indigo-100 mt-1">
                          {jobMatch.keyword_match_percentage ?? 0}%
                        </p>
                      </div>
                    </div>

                    {jobMatch.missing_keywords?.length > 0 ? (
                      <>
                        <h4 className="font-semibold text-white mb-3">
                          Where to address missing keywords
                        </h4>
                        <div className="space-y-3">
                          {jobMatch.missing_keywords.map((keyword) => (
                            <div
                              key={keyword}
                              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-lg bg-[#101a2c] border border-indigo-100 p-4"
                            >
                              <span className="font-semibold text-slate-100">
                                {keyword}
                              </span>
                              <span className="text-sm text-indigo-200">
                                Suggested section: <strong>{getSuggestedSection(keyword)}</strong>
                              </span>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-slate-300 mt-4">
                          These are placement suggestions, not claims about your experience. Add a keyword only when it accurately describes a skill, project, or experience you genuinely have.
                        </p>
                      </>
                    ) : (
                      <p className="text-emerald-200 font-medium">
                        No missing keywords were identified for this job description. Keep your resume accurate and tailored to the role.
                      </p>
                    )}
                  </div>

                  {/* Recommendations */}
                  {jobMatch.recommendations?.length > 0 && (
                    <div className="bg-amber-500/10 border border-amber-400/20 rounded-xl p-5">
                      <h3 className="text-lg font-bold text-amber-200 mb-3">
                        Job Match Recommendations
                      </h3>

                      <ul className="space-y-3">
                        {jobMatch.recommendations.map((recommendation, index) => (
                          <li key={index} className="flex gap-3 text-slate-300">
                            <span className="text-amber-300 font-bold">
                              {index + 1}.
                            </span>

                            <span>{recommendation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Resume;