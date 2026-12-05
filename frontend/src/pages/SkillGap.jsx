
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

function SkillGap() {
    const navigate = useNavigate();
    const location = useLocation();

    const [jobs, setJobs] = useState([]);
    const [selectedJobId, setSelectedJobId] = useState(
        location.state?.jobId ? String(location.state.jobId) : ""
    );
    const [analysis, setAnalysis] = useState(null);

    const [loadingJobs, setLoadingJobs] = useState(true);
    const [loadingAnalysis, setLoadingAnalysis] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchJobs();
    }, []);

    useEffect(() => {
        if (selectedJobId) {
            fetchSkillGap(selectedJobId);
        }
    }, [selectedJobId]);

    const fetchJobs = async () => {
        try {
            setLoadingJobs(true);
            setMessage("");

            const response = await api.get("/jobs/recommendations/me");
            const data = response.data;

            const jobsList = Array.isArray(data)
                ? data
                : data.recommendations || [];

            setJobs(jobsList);

            if (jobsList.length > 0) {
                const requestedId = location.state?.jobId
                    ? String(location.state.jobId)
                    : "";

                const matchingJob = jobsList.find(
                    (job) => String(job.job_id) === requestedId
                );

                setSelectedJobId(
                    matchingJob
                        ? String(matchingJob.job_id)
                        : String(jobsList[0].job_id)
                );
            } else {
                setSelectedJobId("");
                setMessage(
                    "No recommended jobs found. Upload and analyze your resume first."
                );
            }
        } catch (error) {
            const detail = error.response?.data?.detail;

            setMessage(
                typeof detail === "string"
                    ? detail
                    : "Unable to load jobs. Please try again."
            );
        } finally {
            setLoadingJobs(false);
        }
    };

    const fetchSkillGap = async (jobId) => {
        try {
            setLoadingAnalysis(true);
            setAnalysis(null);
            setMessage("");

            const response = await api.get(
                `/jobs/${jobId}/skill-gap`
            );

            setAnalysis(response.data);
        } catch (error) {
            const detail = error.response?.data?.detail;

            setMessage(
                typeof detail === "string"
                    ? detail
                    : "Unable to generate skill gap analysis."
            );
        } finally {
            setLoadingAnalysis(false);
        }
    };

    const matchedSkills = analysis?.matched_skills || [];
    const missingSkills = analysis?.missing_skills || [];
    const recommendations = analysis?.learning_recommendations || [];
    const matchPercentage = Number(analysis?.match_percentage ?? 0);
    const safePercentage = Math.min(
        100,
        Math.max(0, matchPercentage)
    );

    const getScoreColor = () => {
        if (safePercentage >= 75) return "text-emerald-400";
        if (safePercentage >= 50) return "text-blue-400";
        return "text-amber-400";
    };

    const getProgressColor = () => {
        if (safePercentage >= 75) return "bg-emerald-400";
        if (safePercentage >= 50) return "bg-blue-500";
        return "bg-amber-400";
    };

    return (
        <div className="min-h-screen bg-[#080d1a] text-slate-100">

            {/* Header */}
            <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b1222]/95 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex flex-wrap justify-between items-center gap-4">

                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <span className="text-xl">🎯</span>
                        </div>

                        <div>
                            <h1 className="text-lg md:text-xl font-bold text-white">
                                Skill Gap Analysis
                            </h1>
                            <p className="text-xs text-slate-400">
                                AI-Powered Career & Placement Assistant
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:border-blue-400/40 transition text-sm font-semibold"
                    >
                        ← Dashboard
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-5 md:px-8 py-9">

                {/* Hero section */}
                <section className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#14274b] via-[#172044] to-[#241a48] p-7 md:p-10 mb-9">

                    <div className="absolute -top-24 -right-16 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-28 right-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

                    <div className="relative z-10 max-w-3xl">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-blue-300 bg-blue-400/10 border border-blue-400/20 px-3 py-2 rounded-full mb-5">
                            <span className="w-2 h-2 rounded-full bg-blue-400" />
                            Career Development
                        </span>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
                            Identify Your
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
                                {" "}Skill Gaps
                            </span>
                        </h2>

                        <p className="text-slate-300 text-sm md:text-base leading-7 max-w-2xl">
                            Compare your current skills with job requirements,
                            discover missing skills, and get learning
                            recommendations to prepare for your target role.
                        </p>

                        <div className="flex flex-wrap gap-3 mt-7">
                            <button
                                onClick={() => navigate("/jobs")}
                                className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition"
                            >
                                View Job Recommendations →
                            </button>

                            <button
                                onClick={() => navigate("/resume")}
                                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-sm transition"
                            >
                                Improve My Resume
                            </button>
                        </div>
                    </div>
                </section>

                {/* Job selection */}
                <section className="rounded-2xl bg-[#111b30] border border-white/10 p-6 md:p-7 mb-8">

                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl">
                            💼
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-white">
                                Select Target Job
                            </h3>
                            <p className="text-sm text-slate-400">
                                Choose a job to compare your skills against
                            </p>
                        </div>
                    </div>

                    {loadingJobs ? (
                        <div className="animate-pulse h-12 bg-slate-800 rounded-xl" />
                    ) : (
                        <select
                            id="jobSelect"
                            value={selectedJobId}
                            onChange={(e) => setSelectedJobId(e.target.value)}
                            className="w-full bg-[#0b1427] border border-white/10 text-white rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        >
                            <option value="" className="bg-[#111b30]">
                                Select a job to analyze
                            </option>

                            {jobs.map((job) => (
                                <option
                                    key={job.job_id}
                                    value={String(job.job_id)}
                                    className="bg-[#111b30]"
                                >
                                    {job.title} - {job.company}
                                </option>
                            ))}
                        </select>
                    )}

                    <p className="text-xs text-slate-500 mt-3">
                        {jobs.length} recommended job(s) available
                    </p>
                </section>

                {/* Error message */}
                {message && (
                    <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-5 mb-7">
                        <div className="flex items-start gap-3">
                            <span className="text-xl">⚠️</span>

                            <div className="flex-1">
                                <p className="text-sm text-red-200">
                                    {message}
                                </p>

                                {!loadingJobs && jobs.length === 0 && (
                                    <button
                                        onClick={fetchJobs}
                                        className="mt-3 text-sm text-red-300 underline font-semibold"
                                    >
                                        Retry
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Loading analysis */}
                {loadingAnalysis && (
                    <div className="rounded-2xl bg-[#111b30] border border-white/10 p-10 text-center">
                        <div className="w-12 h-12 border-4 border-blue-400/20 border-t-blue-400 rounded-full animate-spin mx-auto mb-5" />

                        <h3 className="text-lg font-bold text-white">
                            Analyzing Your Skills
                        </h3>

                        <p className="text-sm text-slate-400 mt-2">
                            Comparing your profile with the selected job requirements...
                        </p>
                    </div>
                )}

                {/* Analysis results */}
                {!loadingAnalysis && analysis && (
                    <div className="space-y-7">

                        {/* Selected job */}
                        <section className="rounded-2xl bg-[#111b30] border border-white/10 p-6 md:p-7">
                            <div className="flex flex-wrap justify-between items-center gap-4">
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-blue-300 font-semibold mb-2">
                                        Analysis Results For
                                    </p>

                                    <h3 className="text-2xl font-bold text-white">
                                        {analysis.job_title}
                                    </h3>

                                    <p className="text-blue-400 font-semibold mt-2">
                                        {analysis.company}
                                    </p>
                                </div>

                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-2xl">
                                    💻
                                </div>
                            </div>
                        </section>

                        {/* Score */}
                        <section className="rounded-2xl bg-[#111b30] border border-white/10 p-6 md:p-8">
                            <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
                                <div>
                                    <h3 className="text-xl font-bold text-white">
                                        Your Skill Match Score
                                    </h3>
                                    <p className="text-sm text-slate-400 mt-1">
                                        How closely your skills match this role
                                    </p>
                                </div>

                                <span className="text-xs text-blue-300 bg-blue-500/10 border border-blue-500/20 px-3 py-2 rounded-lg">
                                    Skill Compatibility
                                </span>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center gap-7">
                                <div className="w-36 h-36 shrink-0 rounded-full border-[10px] border-slate-800 flex flex-col items-center justify-center relative">
                                    <div
                                        className="absolute inset-[-10px] rounded-full"
                                        style={{
                                            background: `conic-gradient(#3b82f6 ${safePercentage * 3.6}deg, transparent 0deg)`,
                                            mask: "radial-gradient(farthest-side, transparent calc(100% - 10px), black calc(100% - 9px))",
                                            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 10px), black calc(100% - 9px))"
                                        }}
                                    />

                                    <span className={`text-3xl font-extrabold ${getScoreColor()}`}>
                                        {matchPercentage}%
                                    </span>

                                    <span className="text-xs text-slate-500 mt-1">
                                        Match Score
                                    </span>
                                </div>

                                <div className="flex-1 w-full">
                                    <div className="flex justify-between text-sm mb-3">
                                        <span className="text-slate-300 font-medium">
                                            Skills Compatibility
                                        </span>
                                        <span className={getScoreColor()}>
                                            {safePercentage}%
                                        </span>
                                    </div>

                                    <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-700 ${getProgressColor()}`}
                                            style={{ width: `${safePercentage}%` }}
                                        />
                                    </div>

                                    <p className="text-sm text-slate-400 mt-4 leading-6">
                                        Your skills match this job's requirements.
                                        Review the missing skills below to identify
                                        areas where you can improve.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Skill summary */}
                        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                            <div className="rounded-2xl bg-[#111b30] border border-emerald-500/20 p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <div>
                                        <p className="text-sm text-slate-400">
                                            Skills You Have
                                        </p>
                                        <h3 className="text-3xl font-bold text-emerald-400 mt-1">
                                            {matchedSkills.length}
                                        </h3>
                                    </div>

                                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-2xl">
                                        ✓
                                    </div>
                                </div>

                                <p className="text-xs text-slate-500">
                                    Skills matching the job requirements
                                </p>
                            </div>

                            <div className="rounded-2xl bg-[#111b30] border border-amber-500/20 p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <div>
                                        <p className="text-sm text-slate-400">
                                            Skills to Develop
                                        </p>
                                        <h3 className="text-3xl font-bold text-amber-400 mt-1">
                                            {missingSkills.length}
                                        </h3>
                                    </div>

                                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-2xl">
                                        ↑
                                    </div>
                                </div>

                                <p className="text-xs text-slate-500">
                                    Skills not currently identified in your profile
                                </p>
                            </div>
                        </section>

                        {/* Matched and missing skills */}
                        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div className="rounded-2xl bg-[#111b30] border border-emerald-500/20 p-6">
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-lg">
                                        ✓
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold text-emerald-300">
                                            Matched Skills
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            {matchedSkills.length} skills identified
                                        </p>
                                    </div>
                                </div>

                                {matchedSkills.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {matchedSkills.map((skill, index) => (
                                            <span
                                                key={`${skill}-${index}`}
                                                className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-3 py-2 rounded-lg text-sm font-medium"
                                            >
                                                ✓ {skill}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-slate-500">
                                        No matched skills found.
                                    </p>
                                )}
                            </div>

                            <div className="rounded-2xl bg-[#111b30] border border-amber-500/20 p-6">
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-lg">
                                        ↑
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold text-amber-300">
                                            Missing Skills
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            {missingSkills.length} skills to develop
                                        </p>
                                    </div>
                                </div>

                                {missingSkills.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {missingSkills.map((skill, index) => (
                                            <span
                                                key={`${skill}-${index}`}
                                                className="bg-amber-500/10 text-amber-300 border border-amber-500/20 px-3 py-2 rounded-lg text-sm font-medium"
                                            >
                                                + {skill}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-emerald-400">
                                        You have all the identified required skills!
                                    </p>
                                )}
                            </div>
                        </section>

                        {/* Learning recommendations */}
                        <section className="rounded-2xl bg-[#111b30] border border-white/10 p-6 md:p-7">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center text-xl">
                                    📚
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-white">
                                        Learning Recommendations
                                    </h3>
                                    <p className="text-sm text-slate-400">
                                        Suggested areas for your career development
                                    </p>
                                </div>
                            </div>

                            {recommendations.length > 0 ? (
                                <div className="space-y-4">
                                    {recommendations.map((recommendation, index) => {
                                        const recommendationText =
                                            typeof recommendation === "string"
                                                ? recommendation
                                                : recommendation.skill ||
                                                  recommendation.recommendation ||
                                                  JSON.stringify(recommendation);

                                        return (
                                            <div
                                                key={index}
                                                className="flex gap-4 items-start rounded-xl bg-[#0b1427] border border-white/5 p-4 hover:border-purple-400/30 transition"
                                            >
                                                <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                                                    {index + 1}
                                                </div>

                                                <div className="flex-1">
                                                    <p className="text-sm text-slate-300 leading-6">
                                                        {recommendationText}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <p className="text-slate-400 text-sm">
                                        No learning recommendations available.
                                    </p>
                                </div>
                            )}

                            <div className="mt-6 rounded-xl bg-blue-500/5 border border-blue-500/15 p-4">
                                <p className="text-sm text-blue-200 leading-6">
                                    <strong className="text-blue-300">
                                        Career Tip:
                                    </strong>{" "}
                                    Focus on learning the missing skills and
                                    building practical projects. Add skills to
                                    your resume only when you genuinely have
                                    the knowledge or experience.
                                </p>
                            </div>
                        </section>

                        {/* Bottom actions */}
                        <section className="flex flex-wrap gap-3">
                            <button
                                onClick={() => navigate("/jobs")}
                                className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition"
                            >
                                ← Back to Jobs
                            </button>

                            <button
                                onClick={() => navigate("/interview")}
                                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-sm transition"
                            >
                                Prepare for Interview →
                            </button>
                        </section>
                    </div>
                )}

            </main>
        </div>
    );
}

export default SkillGap;
