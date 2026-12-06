
import { useState } from "react";

const features = [
    {
        title: "Resume Analysis",
        description: "Analyze your resume, check ATS scores and discover ways to improve it.",
        path: "/resume",
        icon: "📄",
        category: "RESUME",
        color: "blue",
    },
    {
        title: "Resume Builder",
        description: "Build a professional, job-ready resume with a live preview.",
        path: "/resume-builder",
        icon: "✨",
        category: "RESUME",
        color: "purple",
    },
    {
        title: "Job Recommendations",
        description: "Discover career opportunities that match your skills.",
        path: "/jobs",
        icon: "💼",
        category: "CAREER",
        color: "cyan",
    },
    {
        title: "Live Job Search",
        description: "Explore real job openings and discover new opportunities.",
        path: "/live-jobs",
        icon: "🌐",
        category: "CAREER",
        color: "green",
    },
    {
        title: "Application Tracker",
        description: "Monitor applications, interviews and placement progress.",
        path: "/applications",
        icon: "📊",
        category: "CAREER",
        color: "orange",
    },
    {
        title: "Skill Gap Analysis",
        description: "Identify missing skills and understand what to learn next.",
        path: "/skill-gap",
        icon: "🎯",
        category: "LEARNING",
        color: "pink",
    },
    {
        title: "Interview Preparation",
        description: "Prepare for technical and HR interviews with practice questions.",
        path: "/interview",
        icon: "🎤",
        category: "LEARNING",
        color: "purple",
    },
    {
        title: "Mock Assessments",
        description: "Test your technical knowledge through interactive assessments.",
        path: "/assessment",
        icon: "🧠",
        category: "LEARNING",
        color: "blue",
    },
    {
        title: "Assessment History",
        description: "Review your previous test results and track your progress.",
        path: "/assessment-history",
        icon: "📈",
        category: "LEARNING",
        color: "cyan",
    },
];


const navigation = [
    { label: "Dashboard", path: "/dashboard", icon: "⌂" },
    { label: "My Profile", path: "/profile", icon: "◉" },
    { label: "Change Password", path: "/change-password", icon: "🔐" },
    { label: "Resume Analysis", path: "/resume", icon: "▤" },
    { label: "Resume Builder", path: "/resume-builder", icon: "✧" },
    { label: "Find Jobs", path: "/jobs", icon: "⌕" },
    { label: "Live Jobs", path: "/live-jobs", icon: "◎" },
    { label: "Applications", path: "/applications", icon: "▣" },
    { label: "Skill Gap", path: "/skill-gap", icon: "◈" },
    { label: "Interview Prep", path: "/interview", icon: "◷" },
    { label: "Assessments", path: "/assessment", icon: "✓" },
    { label: "Analytics", path: "/analytics", icon: "▥" },
    { label: "Notifications", path: "/notifications", icon: "♧" },
];


function Dashboard() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [search, setSearch] = useState("");

    const openPage = (path) => {
        window.location.href = path;
    };

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        window.location.href = "/login";
    };

    const filteredFeatures = features.filter((feature) =>
        feature.title.toLowerCase().includes(search.toLowerCase())
    );

    const colorStyles = {
        blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
        green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
        pink: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    };

    return (
        <div className="min-h-screen bg-[#080d1a] text-slate-100">

            {/* Mobile menu backdrop */}
            {menuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[265px] flex-col border-r border-white/[0.07] bg-[#0c1425] transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                    }`}
            >
                <div className="flex h-[78px] items-center gap-3 border-b border-white/[0.07] px-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-bold shadow-lg shadow-blue-500/20">
                        C
                    </div>
                    <div>
                        <h1 className="text-sm font-bold tracking-wide text-white">
                            CareerPilot
                        </h1>
                        <p className="text-[10px] tracking-[2px] text-slate-500">
                            AI CAREER PLATFORM
                        </p>
                    </div>
                </div>

                <div className="px-4 pt-7">
                    <p className="mb-3 px-3 text-[10px] font-bold tracking-[2px] text-slate-500">
                        WORKSPACE
                    </p>

                    <nav className="space-y-1">
                        {navigation.map((item) => {
                            const active = item.path === "/dashboard";

                            return (
                                <button
                                    key={item.path}
                                    onClick={() => openPage(item.path)}
                                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all ${active
                                            ? "border border-blue-400/20 bg-blue-500/15 font-semibold text-blue-300"
                                            : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                                        }`}
                                >
                                    <span className="w-5 text-center text-lg">
                                        {item.icon}
                                    </span>
                                    {item.label}
                                    {active && (
                                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-400" />
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                <div className="mt-auto p-4">
                    <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-4">
                        <div className="mb-2 text-2xl">🚀</div>
                        <h3 className="text-sm font-semibold text-white">
                            Your next opportunity awaits
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                            Keep improving your skills and preparing for your dream job.
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-400 transition hover:bg-red-500/10"
                    >
                        <span className="text-lg">↪</span>
                        Sign out
                    </button>
                </div>
            </aside>

            {/* Main area */}
            <div className="min-h-screen lg:ml-[265px]">

                {/* Top navigation */}
                <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-white/[0.07] bg-[#080d1a]/90 px-5 backdrop-blur-xl sm:px-8">

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="rounded-lg border border-white/10 px-3 py-2 text-slate-300 lg:hidden"
                        >
                            ☰
                        </button>

                        <div>
                            <p className="text-xs text-slate-500">Workspace / Overview</p>
                            <h2 className="text-sm font-semibold text-white sm:text-base">
                                Dashboard
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <button
                            onClick={() => openPage("/notifications")}
                            className="relative rounded-xl border border-white/10 p-2.5 text-lg text-slate-300 transition hover:bg-white/5"
                            title="Notifications"
                        >
                            ♧
                            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-400" />
                        </button>

                        <button
                            onClick={() => openPage("/profile")}
                            className="flex items-center gap-2 rounded-xl border border-white/10 p-2 transition hover:bg-white/5"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-sm font-bold">
                                S
                            </div>
                            <span className="hidden text-sm font-medium text-slate-200 sm:block">
                                My Account
                            </span>
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
                        >
                            <span>↪</span>
                            <span>Logout</span>
                        </button>
                    </div>
                </header>

                {/* Dashboard content */}
                <main className="mx-auto max-w-[1500px] p-5 sm:p-8">

                    {/* Welcome banner */}
                    <section className="relative mb-8 overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-r from-[#142b50] via-[#19264c] to-[#302052] p-7 sm:p-10">

                        <div className="pointer-events-none absolute -right-10 -top-28 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
                        <div className="pointer-events-none absolute bottom-[-100px] right-[25%] h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />

                        <div className="relative z-10 max-w-2xl">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-1.5 text-xs font-medium text-blue-200">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                                YOUR CAREER JOURNEY STARTS HERE
                            </div>

                            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                                Build your future.
                                <br />
                                <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                                    Get career ready.
                                </span>
                            </h1>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                                Welcome to your AI-powered career workspace. Improve your
                                resume, discover opportunities, develop your skills and prepare
                                for your next interview.
                            </p>

                            <button
                                onClick={() => openPage("/resume")}
                                className="mt-7 rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-400"
                            >
                                Analyze My Resume →
                            </button>
                        </div>

                        <div className="pointer-events-none absolute bottom-5 right-8 hidden text-[120px] opacity-10 xl:block">
                            ✦
                        </div>
                    </section>

                    {/* Quick overview */}
                    <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {[
                            { label: "Career Tools", value: "09", icon: "⚙", color: "text-blue-400" },
                            { label: "Resume Workspace", value: "02", icon: "📄", color: "text-purple-400" },
                            { label: "Learning Tools", value: "04", icon: "🎓", color: "text-cyan-400" },
                            { label: "Career Resources", value: "03", icon: "💼", color: "text-emerald-400" },
                        ].map((stat) => (
                            <div
                                key={stat.label}
                                className="rounded-2xl border border-white/[0.07] bg-[#101a2c] p-5 transition hover:-translate-y-1 hover:border-blue-400/30"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-slate-400">{stat.label}</p>
                                    <span className={`text-xl ${stat.color}`}>{stat.icon}</span>
                                </div>
                                <p className="mt-3 text-3xl font-bold tracking-tight text-white">
                                    {stat.value}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Available in your workspace
                                </p>
                            </div>
                        ))}
                    </section>

                    {/* Feature heading */}
                    <section className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <p className="mb-2 text-xs font-bold tracking-[2px] text-blue-400">
                                EXPLORE YOUR WORKSPACE
                            </p>
                            <h2 className="text-2xl font-bold text-white">
                                Career development tools
                            </h2>
                            <p className="mt-2 text-sm text-slate-400">
                                Everything you need to move closer to your career goals.
                            </p>
                        </div>

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search tools..."
                            className="w-full rounded-xl border border-white/10 bg-[#101a2c] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50 sm:w-64"
                        />
                    </section>

                    {/* Feature cards */}
                    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {filteredFeatures.map((feature) => (
                            <div
                                key={feature.title}
                                onClick={() => openPage(feature.path)}
                                className="group cursor-pointer rounded-2xl border border-white/[0.07] bg-[#101a2c] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-[#142139] hover:shadow-xl hover:shadow-blue-950/20"
                            >
                                <div className="mb-5 flex items-center justify-between">
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl border text-2xl ${colorStyles[feature.color]}`}>
                                        {feature.icon}
                                    </div>
                                    <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-semibold tracking-wider text-slate-500">
                                        {feature.category}
                                    </span>
                                </div>

                                <h3 className="text-lg font-semibold text-white transition group-hover:text-blue-300">
                                    {feature.title}
                                </h3>

                                <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-400">
                                    {feature.description}
                                </p>

                                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                                    <span className="text-sm font-medium text-blue-400">
                                        Open workspace
                                    </span>
                                    <span className="text-lg text-slate-500 transition group-hover:translate-x-1 group-hover:text-blue-400">
                                        →
                                    </span>
                                </div>
                            </div>
                        ))}

                        {filteredFeatures.length === 0 && (
                            <div className="col-span-full rounded-2xl border border-white/10 bg-[#101a2c] p-10 text-center">
                                <p className="text-lg font-semibold text-white">
                                    No tools found
                                </p>
                                <p className="mt-2 text-sm text-slate-400">
                                    Try searching with a different name.
                                </p>
                            </div>
                        )}
                    </section>

                    {/* Bottom sections */}
                    <section className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">

                        <div className="rounded-2xl border border-white/[0.07] bg-[#101a2c] p-6">
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-2xl text-blue-400">
                                📊
                            </div>
                            <h3 className="text-lg font-semibold text-white">
                                Placement Analytics
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Explore your assessment performance, application statistics
                                and career preparation progress.
                            </p>
                            <button
                                onClick={() => openPage("/analytics")}
                                className="mt-5 rounded-xl border border-blue-400/30 bg-blue-500/10 px-5 py-2.5 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/20"
                            >
                                View Analytics →
                            </button>
                        </div>

                        <div className="rounded-2xl border border-white/[0.07] bg-[#101a2c] p-6">
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-2xl text-purple-400">
                                🔔
                            </div>
                            <h3 className="text-lg font-semibold text-white">
                                Notifications & Reminders
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Stay informed about application updates, interviews and
                                preparation reminders.
                            </p>
                            <button
                                onClick={() => openPage("/notifications")}
                                className="mt-5 rounded-xl border border-purple-400/30 bg-purple-500/10 px-5 py-2.5 text-sm font-semibold text-purple-300 transition hover:bg-purple-500/20"
                            >
                                Open Notifications →
                            </button>
                        </div>

                    </section>

                    <footer className="mt-10 border-t border-white/[0.07] py-6 text-center text-xs text-slate-600">
                        CareerPilot · AI-Powered Career & Placement Assistant
                    </footer>

                </main>
            </div>
        </div>
    );
}

export default Dashboard;
