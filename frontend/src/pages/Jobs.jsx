
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Jobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            setMessage("");

            const response = await api.get("/jobs/recommendations/me");

            const data = response.data;
            setJobs(
                Array.isArray(data)
                    ? data
                    : data.recommendations || []
            );
        } catch (error) {
            const detail = error.response?.data?.detail;

            setMessage(
                typeof detail === "string"
                    ? detail
                    : "Unable to load job recommendations. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const getMatchColor = (percentage) => {
        const score = Number(percentage) || 0;

        if (score >= 75) return "text-emerald-400";
        if (score >= 50) return "text-blue-400";
        return "text-amber-400";
    };

    const getMatchBarColor = (percentage) => {
        const score = Number(percentage) || 0;

        if (score >= 75) return "bg-emerald-400";
        if (score >= 50) return "bg-blue-500";
        return "bg-amber-400";
    };

    const SkillTag = ({ skill, type }) => (
        <span
            className={`inline-block px-3 py-1.5 rounded-lg text-xs font-medium border ${
                type === "matched"
                    ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-300 border-amber-500/20"
            }`}
        >
            {skill}
        </span>
    );

    return (
        <div className="min-h-screen bg-[#080d1a] text-slate-100">

            {/* Header */}
            <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b1222]/95 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex flex-wrap justify-between items-center gap-4">

                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <span className="text-xl">💼</span>
                        </div>

                        <div>
                            <h1 className="text-lg md:text-xl font-bold text-white">
                                Job Recommendations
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

                {/* Page introduction */}
                <section className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#14274b] via-[#172044] to-[#241a48] p-7 md:p-10 mb-9">

                    <div className="absolute -top-24 -right-16 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-28 right-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

                    <div className="relative z-10 max-w-3xl">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-blue-300 bg-blue-400/10 border border-blue-400/20 px-3 py-2 rounded-full mb-5">
                            <span className="w-2 h-2 rounded-full bg-blue-400" />
                            Career Opportunities
                        </span>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
                            Find Your Next
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
                                {" "}Career Opportunity
                            </span>
                        </h2>

                        <p className="text-slate-300 text-sm md:text-base leading-7 max-w-2xl">
                            Discover job opportunities based on your resume,
                            technical skills, and qualifications. Explore your
                            matches and identify the skills you need to improve.
                        </p>

                        <div className="flex flex-wrap gap-3 mt-7">
                            <button
                                onClick={() => navigate("/resume")}
                                className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition"
                            >
                                Analyze My Resume →
                            </button>

                            <button
                                onClick={fetchJobs}
                                disabled={loading}
                                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-sm transition disabled:opacity-50"
                            >
                                {loading ? "Refreshing..." : "↻ Refresh Jobs"}
                            </button>
                        </div>
                    </div>
                </section>

                {/* Statistics */}
                <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">

                    <div className="rounded-2xl bg-[#111b30] border border-white/10 p-5 hover:border-blue-400/30 transition">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-slate-400">
                                    Recommended Opportunities
                                </p>
                                <h3 className="text-3xl font-bold text-white mt-2">
                                    {loading ? "—" : jobs.length}
                                </h3>
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-2xl">
                                📋
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-[#111b30] border border-white/10 p-5 hover:border-purple-400/30 transition">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-slate-400">
                                    Strong Matches
                                </p>
                                <h3 className="text-3xl font-bold text-emerald-400 mt-2">
                                    {loading
                                        ? "—"
                                        : jobs.filter(
                                            (job) =>
                                                Number(job.match_percentage) >= 75
                                        ).length}
                                </h3>
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-2xl">
                                🎯
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section heading */}
                <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white">
                            Recommended For You
                        </h2>
                        <p className="text-sm text-slate-400 mt-1">
                            Opportunities matched with your profile
                        </p>
                    </div>

                    <span className="text-xs text-blue-300 bg-blue-500/10 border border-blue-500/20 px-3 py-2 rounded-lg">
                        Personalized Recommendations
                    </span>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="rounded-2xl bg-[#111b30] border border-white/10 p-6 animate-pulse"
                            >
                                <div className="h-5 w-2/3 bg-slate-700 rounded mb-4" />
                                <div className="h-4 w-1/3 bg-slate-700 rounded mb-7" />
                                <div className="h-3 w-full bg-slate-800 rounded mb-3" />
                                <div className="h-3 w-4/5 bg-slate-800 rounded mb-3" />
                                <div className="h-10 w-full bg-slate-800 rounded mt-6" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Error */}
                {!loading && message && (
                    <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">⚠️</span>

                            <div>
                                <h3 className="font-bold text-red-300 mb-1">
                                    Unable to Load Jobs
                                </h3>

                                <p className="text-sm text-red-200/80">
                                    {message}
                                </p>

                                <button
                                    onClick={fetchJobs}
                                    className="mt-4 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 text-sm font-semibold transition"
                                >
                                    Try Again
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Empty state */}
                {!loading && !message && jobs.length === 0 && (
                    <div className="rounded-3xl border border-white/10 bg-[#111b30] p-10 text-center">
                        <div className="w-20 h-20 mx-auto rounded-2xl bg-blue-500/10 flex items-center justify-center text-4xl mb-6">
                            🔍
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-3">
                            No Job Recommendations Yet
                        </h3>

                        <p className="text-slate-400 max-w-lg mx-auto leading-7">
                            Upload and analyze your resume to discover
                            personalized job recommendations based on your
                            skills and qualifications.
                        </p>

                        <button
                            onClick={() => navigate("/resume")}
                            className="mt-7 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold transition shadow-lg shadow-blue-600/20"
                        >
                            Analyze My Resume →
                        </button>
                    </div>
                )}

                {/* Job cards */}
                {!loading && !message && jobs.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {jobs.map((job, index) => {
                            const match = Math.min(
                                100,
                                Math.max(0, Number(job.match_percentage) || 0)
                            );

                            const matchedSkills = Array.isArray(job.matched_skills)
                                ? job.matched_skills
                                : [];

                            const missingSkills = Array.isArray(job.missing_skills)
                                ? job.missing_skills
                                : [];

                            return (
                                <article
                                    key={job.job_id || job.id || index}
                                    className="group rounded-2xl bg-[#111b30] border border-white/10 p-6 hover:border-blue-400/40 hover:shadow-xl hover:shadow-blue-950/30 transition duration-300"
                                >

                                    {/* Job heading */}
                                    <div className="flex justify-between items-start gap-4 mb-5">
                                        <div className="flex gap-3 min-w-0">
                                            <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-xl">
                                                💻
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition">
                                                    {job.title ||
                                                        job.job_title ||
                                                        "Job Opportunity"}
                                                </h3>

                                                <p className="text-sm text-blue-400 font-semibold mt-1">
                                                    {job.company ||
                                                        job.company_name ||
                                                        "Company not specified"}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="shrink-0 text-xs text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg">
                                            #{index + 1}
                                        </span>
                                    </div>

                                    {/* Location */}
                                    <div className="flex items-center gap-2 text-sm text-slate-400 mb-5">
                                        <span>📍</span>
                                        <span>
                                            {job.location || "Location not specified"}
                                        </span>
                                    </div>

                                    {/* Match percentage */}
                                    <div className="rounded-xl bg-[#0b1427] border border-white/5 p-4 mb-5">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-sm font-medium text-slate-300">
                                                Resume Match Score
                                            </span>

                                            <span className={`text-xl font-extrabold ${getMatchColor(match)}`}>
                                                {job.match_percentage !== undefined
                                                    ? `${job.match_percentage}%`
                                                    : "N/A"}
                                            </span>
                                        </div>

                                        <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-700 ${getMatchBarColor(match)}`}
                                                style={{ width: `${match}%` }}
                                            />
                                        </div>

                                        <p className="text-xs text-slate-500 mt-2">
                                            Based on your available skills and qualifications
                                        </p>
                                    </div>

                                    {/* Matched skills */}
                                    <div className="mb-5">
                                        <div className="flex justify-between items-center mb-3">
                                            <h4 className="text-sm font-semibold text-emerald-300">
                                                ✓ Matched Skills
                                            </h4>

                                            <span className="text-xs text-slate-500">
                                                {matchedSkills.length} found
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {matchedSkills.length > 0 ? (
                                                matchedSkills.map((skill, i) => (
                                                    <SkillTag
                                                        key={`${skill}-${i}`}
                                                        skill={skill}
                                                        type="matched"
                                                    />
                                                ))
                                            ) : (
                                                <p className="text-xs text-slate-500">
                                                    No matched skills available.
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Missing skills */}
                                    <div className="mb-6">
                                        <div className="flex justify-between items-center mb-3">
                                            <h4 className="text-sm font-semibold text-amber-300">
                                                + Skills to Improve
                                            </h4>

                                            <span className="text-xs text-slate-500">
                                                {missingSkills.length} missing
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {missingSkills.length > 0 ? (
                                                missingSkills.map((skill, i) => (
                                                    <SkillTag
                                                        key={`${skill}-${i}`}
                                                        skill={skill}
                                                        type="missing"
                                                    />
                                                ))
                                            ) : (
                                                <p className="text-xs text-slate-500">
                                                    No missing skills identified.
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex flex-wrap gap-3 pt-5 border-t border-white/10">
                                        <button
                                            onClick={() =>
                                                navigate("/skill-gap", {
                                                    state: {
                                                        jobId: job.job_id || job.id,
                                                        jobTitle:
                                                            job.title ||
                                                            job.job_title ||
                                                            "Job Opportunity",
                                                    },
                                                })
                                            }
                                            className="flex-1 min-w-[140px] px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition shadow-lg shadow-blue-600/10"
                                        >
                                            Skill Gap Analysis →
                                        </button>

                                        <button
                                            onClick={() =>
                                                navigate("/interview", {
                                                    state: {
                                                        jobId: job.job_id || job.id,
                                                        jobTitle:
                                                            job.title ||
                                                            job.job_title ||
                                                            "Job Opportunity",
                                                    },
                                                })
                                            }
                                            className="flex-1 min-w-[140px] px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-sm font-semibold transition"
                                        >
                                            Interview Prep
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* Footer information */}
                {!loading && !message && jobs.length > 0 && (
                    <div className="mt-9 rounded-2xl border border-blue-500/15 bg-blue-500/5 p-5">
                        <div className="flex gap-3 items-start">
                            <span className="text-xl">💡</span>
                            <div>
                                <h4 className="font-semibold text-blue-300 mb-1">
                                    Career Improvement Tip
                                </h4>
                                <p className="text-sm text-slate-400 leading-6">
                                    Focus on developing the missing skills shown
                                    in your job recommendations. Use Skill Gap
                                    Analysis to understand what you should learn
                                    next. Only list skills on your resume that
                                    you genuinely possess.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}

export default Jobs;
