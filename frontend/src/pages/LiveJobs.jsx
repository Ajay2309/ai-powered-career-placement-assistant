
import { useEffect, useState } from "react";
import api from "../services/api";

function LiveJobs() {
    const [jobs, setJobs] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [location, setLocation] = useState("All");
    const [jobType, setJobType] = useState("All");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [total, setTotal] = useState(0);

    const searchJobs = async (searchTerm = keyword) => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/live-jobs/search", {
                params: {
                    keyword: searchTerm,
                    limit: 50,
                },
            });

            setJobs(response.data.jobs || []);
            setTotal(response.data.total || 0);
            setKeyword(searchTerm);
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to load live jobs. Please try again."
            );
            setJobs([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        searchJobs("");
    }, []);

    const cleanDescription = (html) => {
        if (!html) return "No description available.";

        return html
            .replace(/<[^>]*>/g, " ")
            .replace(/&nbsp;/g, " ")
            .replace(/&amp;/g, "&")
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/\s+/g, " ")
            .trim();
    };

    const filteredJobs = jobs.filter((job) => {
        const matchesLocation =
            location === "All" ||
            (job.location || "").toLowerCase().includes(location.toLowerCase());

        const matchesType =
            jobType === "All" ||
            (job.job_type || "").toLowerCase().includes(jobType.toLowerCase());

        return matchesLocation && matchesType;
    });

    const handleSearch = (e) => {
        e.preventDefault();
        searchJobs(searchInput.trim());
    };

    const resetFilters = () => {
        setSearchInput("");
        setKeyword("");
        setLocation("All");
        setJobType("All");
        searchJobs("");
    };

    const styles = `
        .live-page {
            min-height: 100vh;
            background: #080d1b;
            color: #f8fafc;
            padding-bottom: 45px;
        }

        .live-header {
            background: rgba(13, 21, 42, 0.92);
            border-bottom: 1px solid rgba(99, 102, 241, 0.2);
            padding: 20px 6%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
        }

        .live-brand {
            font-size: 23px;
            font-weight: 800;
            letter-spacing: -0.7px;
        }

        .live-brand span {
            color: #818cf8;
        }

        .live-header p {
            color: #94a3b8;
            font-size: 12px;
            margin-top: 3px;
        }

        .live-dashboard-btn {
            background: linear-gradient(135deg, #4f46e5, #7c3aed);
            border: none;
            color: white;
            padding: 11px 20px;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
            transition: 0.2s;
        }

        .live-dashboard-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 7px 22px rgba(99, 102, 241, 0.3);
        }

        .live-container {
            width: 90%;
            max-width: 1250px;
            margin: auto;
            padding-top: 42px;
        }

        .live-hero {
            background:
                radial-gradient(circle at 85% 15%, rgba(124, 58, 237, 0.25), transparent 35%),
                linear-gradient(120deg, #111c3b, #151538 65%, #201747);
            border: 1px solid rgba(129, 140, 248, 0.25);
            border-radius: 22px;
            padding: 38px;
            margin-bottom: 28px;
            position: relative;
            overflow: hidden;
        }

        .live-eyebrow {
            color: #a5b4fc;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 2px;
            text-transform: uppercase;
            margin-bottom: 13px;
        }

        .live-hero h1 {
            font-size: clamp(28px, 4vw, 42px);
            font-weight: 850;
            line-height: 1.2;
            margin-bottom: 13px;
        }

        .live-gradient-text {
            background: linear-gradient(90deg, #818cf8, #c084fc);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .live-hero > p {
            color: #cbd5e1;
            max-width: 650px;
            line-height: 1.7;
        }

        .live-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
            margin-bottom: 25px;
        }

        .live-stat {
            background: #111a31;
            border: 1px solid #263452;
            padding: 19px;
            border-radius: 15px;
        }

        .live-stat-label {
            color: #94a3b8;
            font-size: 13px;
            margin-bottom: 8px;
        }

        .live-stat-value {
            font-size: 25px;
            font-weight: 800;
            color: #e0e7ff;
        }

        .live-panel {
            background: #111a30;
            border: 1px solid #273653;
            border-radius: 17px;
            padding: 23px;
            margin-bottom: 22px;
            box-shadow: 0 10px 35px rgba(0, 0, 0, 0.12);
        }

        .live-panel-title {
            font-size: 17px;
            font-weight: 750;
            margin-bottom: 16px;
        }

        .live-search-form {
            display: flex;
            gap: 12px;
        }

        .live-input, .live-select {
            width: 100%;
            background: #0b1326;
            border: 1px solid #354566;
            color: #f8fafc;
            padding: 14px 15px;
            border-radius: 10px;
            outline: none;
            font-size: 14px;
        }

        .live-input {
            flex: 1;
        }

        .live-input:focus, .live-select:focus {
            border-color: #818cf8;
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.13);
        }

        .live-input::placeholder {
            color: #64748b;
        }

        .live-search-btn {
            background: linear-gradient(135deg, #4f46e5, #7c3aed);
            color: white;
            border: none;
            padding: 0 25px;
            border-radius: 10px;
            font-weight: 750;
            cursor: pointer;
            min-width: 145px;
        }

        .live-search-btn:disabled {
            opacity: 0.55;
            cursor: not-allowed;
        }

        .live-filter-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
        }

        .live-filter-label {
            display: block;
            color: #cbd5e1;
            font-size: 13px;
            font-weight: 650;
            margin-bottom: 9px;
        }

        .live-results-heading {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin: 30px 0 18px;
        }

        .live-results-heading h2 {
            font-size: 21px;
            font-weight: 800;
        }

        .live-results-heading p {
            color: #94a3b8;
            font-size: 12px;
            margin-top: 4px;
        }

        .live-reset {
            background: transparent;
            color: #a5b4fc;
            border: 1px solid #3b4770;
            padding: 9px 14px;
            border-radius: 9px;
            cursor: pointer;
            font-size: 13px;
            font-weight: 650;
        }

        .live-reset:hover {
            background: #202b4a;
        }

        .live-job-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 19px;
        }

        .live-job-card {
            background: linear-gradient(145deg, #131e38, #10182c);
            border: 1px solid #2b3b5c;
            border-radius: 17px;
            padding: 23px;
            transition: 0.25s ease;
            display: flex;
            flex-direction: column;
        }

        .live-job-card:hover {
            transform: translateY(-4px);
            border-color: #7775ed;
            box-shadow: 0 12px 32px rgba(79, 70, 229, 0.15);
        }

        .live-company-row {
            display: flex;
            align-items: flex-start;
            gap: 14px;
            margin-bottom: 17px;
        }

        .live-company-logo {
            width: 52px;
            height: 52px;
            object-fit: contain;
            border-radius: 12px;
            background: white;
            padding: 5px;
            flex-shrink: 0;
        }

        .live-company-fallback {
            width: 52px;
            height: 52px;
            border-radius: 12px;
            background: linear-gradient(135deg, #4338ca, #9333ea);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 23px;
            font-weight: 800;
            flex-shrink: 0;
        }

        .live-job-title {
            font-size: 18px;
            line-height: 1.4;
            font-weight: 800;
            color: #f8fafc;
            margin-bottom: 5px;
        }

        .live-company-name {
            color: #a5b4fc;
            font-size: 13px;
            font-weight: 600;
        }

        .live-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 17px;
        }

        .live-tag {
            background: rgba(99, 102, 241, 0.13);
            border: 1px solid rgba(129, 140, 248, 0.22);
            color: #c7d2fe;
            border-radius: 20px;
            padding: 6px 11px;
            font-size: 11px;
            font-weight: 650;
            text-transform: capitalize;
        }

        .live-tag-type {
            background: rgba(16, 185, 129, 0.1);
            border-color: rgba(16, 185, 129, 0.2);
            color: #6ee7b7;
        }

        .live-tag-category {
            background: rgba(168, 85, 247, 0.12);
            border-color: rgba(168, 85, 247, 0.22);
            color: #d8b4fe;
        }

        .live-salary {
            color: #e2e8f0;
            font-size: 13px;
            font-weight: 700;
            margin-bottom: 12px;
        }

        .live-description {
            color: #a8b4c8;
            font-size: 13px;
            line-height: 1.7;
            margin-bottom: 20px;
            flex: 1;
        }

        .live-card-footer {
            border-top: 1px solid #293653;
            padding-top: 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }

        .live-source {
            color: #64748b;
            font-size: 11px;
        }

        .live-apply-btn {
            background: linear-gradient(135deg, #4f46e5, #7c3aed);
            color: white;
            text-decoration: none;
            padding: 10px 15px;
            border-radius: 9px;
            font-size: 12px;
            font-weight: 750;
            transition: 0.2s;
        }

        .live-apply-btn:hover {
            filter: brightness(1.2);
            transform: translateY(-1px);
        }

        .live-message {
            background: #111a30;
            border: 1px solid #293653;
            border-radius: 15px;
            padding: 35px 20px;
            text-align: center;
            color: #cbd5e1;
            margin-top: 10px;
        }

        .live-message h3 {
            font-size: 20px;
            color: white;
            font-weight: 750;
            margin-bottom: 9px;
        }

        .live-error {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(248, 113, 113, 0.3);
            color: #fca5a5;
            padding: 14px;
            border-radius: 10px;
            margin-bottom: 18px;
            font-size: 13px;
        }

        .live-footer {
            color: #64748b;
            text-align: center;
            font-size: 12px;
            margin-top: 35px;
        }

        @media (max-width: 750px) {
            .live-container {
                width: 92%;
                padding-top: 25px;
            }

            .live-hero {
                padding: 25px 20px;
            }

            .live-job-grid {
                grid-template-columns: 1fr;
            }

            .live-search-form {
                flex-direction: column;
            }

            .live-search-btn {
                min-height: 47px;
            }

            .live-filter-grid {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 480px) {
            .live-header {
                padding: 16px 4%;
            }

            .live-brand {
                font-size: 18px;
            }

            .live-dashboard-btn {
                padding: 9px 12px;
                font-size: 12px;
            }

            .live-stats {
                gap: 8px;
            }

            .live-stat {
                padding: 12px 9px;
            }

            .live-stat-value {
                font-size: 19px;
            }

            .live-stat-label {
                font-size: 10px;
            }

            .live-results-heading {
                align-items: flex-start;
            }

            .live-results-heading h2 {
                font-size: 17px;
            }

            .live-card-footer {
                align-items: flex-start;
                flex-direction: column;
            }
        }
    `;

    return (
        <div className="live-page">
            <style>{styles}</style>

            <header className="live-header">
                <div>
                    <div className="live-brand">
                        CareerPilot <span>AI</span>
                    </div>
                    <p>Your career. Your next opportunity.</p>
                </div>

                <button
                    className="live-dashboard-btn"
                    onClick={() => window.location.href = "/dashboard"}
                >
                    ← Dashboard
                </button>
            </header>

            <main className="live-container">

                <section className="live-hero">
                    <div className="live-eyebrow">
                        Career opportunities · Live search
                    </div>

                    <h1>
                        Discover Your Next
                        <br />
                        <span className="live-gradient-text">
                            Career Opportunity.
                        </span>
                    </h1>

                    <p>
                        Explore job opportunities from external employers.
                        Search by skills, roles and interests to find your
                        next career move.
                    </p>
                </section>

                <section className="live-stats">
                    <div className="live-stat">
                        <div className="live-stat-label">Jobs Retrieved</div>
                        <div className="live-stat-value">{total}</div>
                    </div>

                    <div className="live-stat">
                        <div className="live-stat-label">Matching Results</div>
                        <div className="live-stat-value">
                            {filteredJobs.length}
                        </div>
                    </div>

                    <div className="live-stat">
                        <div className="live-stat-label">Search Status</div>
                        <div className="live-stat-value" style={{
                            fontSize: "19px",
                            color: loading ? "#fbbf24" : "#6ee7b7"
                        }}>
                            {loading ? "Searching..." : "Ready"}
                        </div>
                    </div>
                </section>

                <section className="live-panel">
                    <h2 className="live-panel-title">
                        <span style={{ color: "#a5b4fc" }}>⌕</span>
                        {" "}Search Job Opportunities
                    </h2>

                    <form
                        onSubmit={handleSearch}
                        className="live-search-form"
                    >
                        <input
                            type="text"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="Try Python Developer, React, Data Analyst..."
                            className="live-input"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="live-search-btn"
                        >
                            {loading ? "Searching..." : "Search Jobs →"}
                        </button>
                    </form>
                </section>

                <section className="live-panel">
                    <h2 className="live-panel-title">
                        Refine Your Search
                    </h2>

                    <div className="live-filter-grid">
                        <div>
                            <label className="live-filter-label">
                                Preferred Location
                            </label>

                            <select
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="live-select"
                            >
                                <option value="All">All Locations</option>
                                <option value="Worldwide">Worldwide</option>
                                <option value="India">India</option>
                                <option value="Asia">Asia</option>
                                <option value="Europe">Europe</option>
                                <option value="United States">United States</option>
                            </select>
                        </div>

                        <div>
                            <label className="live-filter-label">
                                Employment Type
                            </label>

                            <select
                                value={jobType}
                                onChange={(e) => setJobType(e.target.value)}
                                className="live-select"
                            >
                                <option value="All">All Types</option>
                                <option value="full_time">Full-time</option>
                                <option value="contract">Contract</option>
                                <option value="part_time">Part-time</option>
                                <option value="internship">Internship</option>
                            </select>
                        </div>
                    </div>
                </section>

                <div className="live-results-heading">
                    <div>
                        <h2>Explore Job Listings</h2>
                        <p>
                            {filteredJobs.length} opportunities matching
                            your current filters
                        </p>
                    </div>

                    <button
                        onClick={resetFilters}
                        className="live-reset"
                    >
                        ↻ Reset Filters
                    </button>
                </div>

                {error && (
                    <div className="live-error">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="live-message">
                        <h3>Finding opportunities...</h3>
                        <p>Please wait while we search for available jobs.</p>
                    </div>
                ) : filteredJobs.length === 0 ? (
                    <div className="live-message">
                        <h3>No jobs found</h3>
                        <p>
                            Try another keyword or remove some filters
                            to discover more opportunities.
                        </p>
                    </div>
                ) : (
                    <div className="live-job-grid">
                        {filteredJobs.map((job) => (
                            <article
                                key={job.id}
                                className="live-job-card"
                            >
                                <div className="live-company-row">
                                    {job.company_logo ? (
                                        <img
                                            src={job.company_logo}
                                            alt={job.company || "Company"}
                                            className="live-company-logo"
                                        />
                                    ) : (
                                        <div className="live-company-fallback">
                                            {job.company?.charAt(0)?.toUpperCase() || "J"}
                                        </div>
                                    )}

                                    <div>
                                        <h3 className="live-job-title">
                                            {job.title}
                                        </h3>

                                        <p className="live-company-name">
                                            {job.company || "Company not specified"}
                                        </p>
                                    </div>
                                </div>

                                <div className="live-tags">
                                    <span className="live-tag">
                                        📍 {job.location || "Remote"}
                                    </span>

                                    {job.job_type && (
                                        <span className="live-tag live-tag-type">
                                            {job.job_type.replace(/_/g, " ")}
                                        </span>
                                    )}

                                    {job.category && (
                                        <span className="live-tag live-tag-category">
                                            {job.category}
                                        </span>
                                    )}
                                </div>

                                <p className="live-salary">
                                    ₹ / Salary: {job.salary || "Not disclosed"}
                                </p>

                                <p className="live-description">
                                    {cleanDescription(job.description).slice(0, 300)}
                                    {job.description?.length > 300 ? "..." : ""}
                                </p>

                                <div className="live-card-footer">
                                    <span className="live-source">
                                        Source: {job.source || "External employer"}
                                    </span>

                                    <a
                                        href={job.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="live-apply-btn"
                                    >
                                        View & Apply ↗
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                <p className="live-footer">
                    Job listings provided by Remotive. Listings may be delayed.
                    Always verify job details on the employer's website.
                </p>

            </main>
        </div>
    );
}

export default LiveJobs;
