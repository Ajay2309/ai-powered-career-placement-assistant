
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await api.post("/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      localStorage.setItem(
        "access_token",
        response.data.access_token
      );

      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.detail || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080e1d] text-white overflow-hidden">

      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-32 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 blur-[130px] rounded-full" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.3) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      {/* Navigation */}
      <header className="relative z-10 border-b border-white/10 bg-[#080e1d]/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <Link to="/login" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-black text-xl shadow-lg shadow-blue-500/20">
              CP
            </div>

            <div>
              <h1 className="font-bold text-lg tracking-tight">
                Career<span className="text-blue-400">Pilot</span> AI
              </h1>
              <p className="text-[10px] text-slate-400 tracking-[2px] uppercase">
                Career & Placement Assistant
              </p>
            </div>
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            AI Career Platform
          </div>

          <Link
            to="/register"
            className="text-sm font-semibold text-blue-300 hover:text-white transition"
          >
            Create Account →
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left branding section */}
          <section className="space-y-8">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/20 bg-blue-400/10 text-blue-300 text-xs font-semibold tracking-wide">
              <span>✦</span>
              INTELLIGENT CAREER MANAGEMENT
            </div>

            <div>
              <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-tight">
                Build Your Future.
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                  Own Your Career.
                </span>
              </h2>

              <p className="mt-6 text-slate-400 text-base sm:text-lg leading-8 max-w-xl">
                Your intelligent career companion for resume analysis,
                skill development, job discovery and interview preparation.
                Everything you need to move closer to your dream job.
              </p>
            </div>

            {/* Feature cards */}
            <div className="grid sm:grid-cols-2 gap-4">

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-lg hover:border-blue-400/40 transition">
                <div className="text-2xl mb-3">✧</div>
                <h3 className="font-semibold">AI Resume Analyzer</h3>
                <p className="text-sm text-slate-400 mt-2">
                  Analyze your resume and improve your ATS score.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-lg hover:border-purple-400/40 transition">
                <div className="text-2xl mb-3">⌘</div>
                <h3 className="font-semibold">Smart Job Matching</h3>
                <p className="text-sm text-slate-400 mt-2">
                  Discover opportunities based on your skills.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-lg hover:border-purple-400/40 transition">
                <div className="text-2xl mb-3">◈</div>
                <h3 className="font-semibold">Skill Gap Analysis</h3>
                <p className="text-sm text-slate-400 mt-2">
                  Identify skills and prepare for your target role.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-lg hover:border-blue-400/40 transition">
                <div className="text-2xl mb-3">◎</div>
                <h3 className="font-semibold">Interview Preparation</h3>
                <p className="text-sm text-slate-400 mt-2">
                  Practice questions and strengthen your confidence.
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="text-emerald-400">●</span>
              One platform. Smarter preparation. Better opportunities.
            </div>
          </section>

          {/* Login section */}
          <section className="w-full max-w-lg mx-auto lg:ml-auto">

            <div className="rounded-3xl border border-white/10 bg-[#111b30]/90 backdrop-blur-2xl shadow-2xl shadow-black/40 p-7 sm:p-10">

              <div className="mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl shadow-lg shadow-blue-500/20 mb-6">
                  ◈
                </div>

                <p className="text-blue-400 text-xs font-bold tracking-[3px] uppercase mb-3">
                  Welcome Back
                </p>

                <h2 className="text-3xl font-bold">
                  Sign in to your account
                </h2>

                <p className="text-slate-400 text-sm mt-3">
                  Access your personalized career dashboard.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full px-4 py-4 rounded-xl bg-[#091224] border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-slate-300">
                      Password
                    </label>

                    <Link
                      to="/forgot-password"
                      className="text-xs text-blue-400 hover:text-blue-300 transition"
                    >
                      Forgot Password?
                    </Link>
                  </div>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      className="w-full px-4 py-4 pr-16 rounded-xl bg-[#091224] border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-blue-400 hover:text-white"
                    >
                      {showPassword ? "HIDE" : "SHOW"}
                    </button>
                  </div>
                </div>

                {message && (
                  <div className="p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Signing In..." : "Sign In to CareerPilot →"}
                </button>

              </form>

              <div className="relative my-8">
                <div className="border-t border-white/10" />
                <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 px-4 bg-[#111b30] text-xs text-slate-500">
                  NEW TO CAREERPILOT?
                </span>
              </div>

              <Link
                to="/register"
                className="block w-full text-center py-4 rounded-xl border border-slate-600 hover:border-blue-400 hover:bg-blue-500/10 text-slate-200 font-semibold transition"
              >
                Create Your Free Account
              </Link>

              <p className="text-center text-xs text-slate-500 mt-8">
                Secure access to your personal career workspace.
              </p>

            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CareerPilot AI. All rights reserved.</p>
          <p>Powered by intelligent career technology.</p>
        </div>
      </footer>

    </div>
  );
}

export default Login;
