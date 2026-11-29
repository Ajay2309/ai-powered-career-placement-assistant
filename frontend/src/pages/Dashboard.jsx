
function Dashboard() {
    const features = [
        {
            title: "Resume Analysis",
            description: "Upload and analyze your resume to identify strengths and weaknesses, check your ATS score, and get improvement suggestions.",
            path: "/resume",
        },
        {
            title: "Resume Builder",
            description: "Create a professional resume with a live preview and download it as a PDF.",
            path: "/resume-builder",
        },
        {
            title: "Job Recommendations",
            description: "Discover jobs matching your skills and qualifications.",
            path: "/jobs",
        },
        {
            title: "Live Job Search",
            description: "Explore real job openings from external companies and apply directly.",
            path: "/live-jobs",
        },
        {
            title: "Application Tracker",
            description: "Track your applications, interviews, shortlists, and placement progress.",
            path: "/applications",
        },
        {
            title: "Skill Gap Analysis",
            description: "Identify missing skills and improve your employability.",
            path: "/skill-gap",
        },
        {
            title: "Interview Preparation",
            description: "Prepare for technical and HR interviews.",
            path: "/interview",
        },
        {
            title: "Mock Assessments",
            description: "Test your technical knowledge through practice assessments.",
            path: "/assessment",
        },
        {
            title: "Assessment History",
            description: "Track your previous assessment scores and performance.",
            path: "/assessment-history",
        },
    ];

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        window.location.href = "/login";
    };

    return (
        <div className="min-h-screen bg-slate-100">
            <header className="bg-slate-900 text-white px-8 py-5 flex justify-between items-center">
                <h1 className="text-xl font-bold">
                    Career & Placement Assistant
                </h1>

                <div className="flex gap-3">
                    <button
                        onClick={() => window.location.href = "/profile"}
                        className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
                    >
                        My Profile
                    </button>

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg"
                    >
                        Logout
                    </button>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">
                    Student Dashboard
                </h2>

                <p className="text-slate-600 mb-8">
                    Welcome! Manage your career preparation from one place.
                </p>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                        >
                            <h3 className="text-xl font-semibold text-slate-900 mb-3">
                                {feature.title}
                            </h3>

                            <p className="text-slate-600">
                                {feature.description}
                            </p>

                            <button
                                onClick={() => window.location.href = feature.path}
                                className="mt-5 text-blue-600 font-semibold hover:text-blue-800"
                            >
                                Explore →
                            </button>
                        </div>
                    ))}
                </div>

                {/* Placement Analytics */}
                <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition mt-6">
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                        Placement Analytics
                    </h3>

                    <p className="text-slate-600 mb-4">
                        Visualize your placement progress, assessment scores,
                        application statistics and performance trends.
                    </p>

                    <button
                        onClick={() => window.location.href = "/analytics"}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        View Analytics →
                    </button>
                </div>

                {/* Notifications */}
                <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition mt-6">
                    <div className="text-3xl mb-3">🔔</div>

                    <h3 className="text-xl font-bold mb-2">
                        Notifications & Reminders
                    </h3>

                    <p className="text-slate-600 mb-4">
                        Manage interview reminders, application updates
                        and placement preparation schedules.
                    </p>

                    <button
                        onClick={() => window.location.href = "/notifications"}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Open Notifications →
                    </button>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
