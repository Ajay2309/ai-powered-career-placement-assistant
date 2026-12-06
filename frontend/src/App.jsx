
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Resume from "./pages/Resume";
import Jobs from "./pages/Jobs";
import SkillGap from "./pages/SkillGap";
import Interview from "./pages/Interview";
import Assessment from "./pages/Assessment";
import AssessmentHistory from "./pages/AssessmentHistory";
import LiveJobs from "./pages/LiveJobs";
import Applications from "./pages/Applications";
import Analytics from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import ResumeBuilder from "./pages/ResumeBuilder";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ChangePassword from "./pages/ChangePassword";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access_token");

  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />

        <Route
          path="/profile"
          element={<ProtectedRoute><Profile /></ProtectedRoute>}
        />

        <Route
          path="/resume"
          element={<ProtectedRoute><Resume /></ProtectedRoute>}
        />

        <Route
          path="/jobs"
          element={<ProtectedRoute><Jobs /></ProtectedRoute>}
        />

        <Route
          path="/live-jobs"
          element={<ProtectedRoute><LiveJobs /></ProtectedRoute>}
        />

        <Route
          path="/skill-gap"
          element={<ProtectedRoute><SkillGap /></ProtectedRoute>}
        />

        <Route
          path="/interview"
          element={<ProtectedRoute><Interview /></ProtectedRoute>}
        />

        <Route
          path="/assessment"
          element={<ProtectedRoute><Assessment /></ProtectedRoute>}
        />

        <Route
          path="/assessment-history"
          element={<ProtectedRoute><AssessmentHistory /></ProtectedRoute>}
        />

        <Route
          path="/applications"
          element={<ProtectedRoute><Applications /></ProtectedRoute>}
        />

        <Route
          path="/analytics"
          element={<ProtectedRoute><Analytics /></ProtectedRoute>}
        />

        <Route
          path="/notifications"
          element={<ProtectedRoute><Notifications /></ProtectedRoute>}
        />

        <Route
          path="/resume-builder"
          element={<ProtectedRoute><ResumeBuilder /></ProtectedRoute>}
        />

        <Route
          path="/change-password"
          element={<ProtectedRoute><ChangePassword /></ProtectedRoute>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
