
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ChangePassword() {
  const [form, setForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSuccess(false);

    if (form.new_password.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      return;
    }

    if (form.new_password !== form.confirm_password) {
      setMessage("New passwords do not match.");
      return;
    }

    if (form.current_password === form.new_password) {
      setMessage("New password must be different from current password.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/change-password", {
        current_password: form.current_password,
        new_password: form.new_password,
      });

      setSuccess(true);
      setMessage(response.data.message);

      setForm({
        current_password: "",
        new_password: "",
        confirm_password: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.detail ||
        "Unable to change password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const passwordField = (
    label,
    name,
    visible,
    toggleVisibility,
    placeholder
  ) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        {label}
      </label>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          name={name}
          value={form[name]}
          onChange={handleChange}
          placeholder={placeholder}
          minLength={name === "current_password" ? undefined : 8}
          maxLength={128}
          required
          className="w-full border border-slate-300 rounded-lg px-4 py-3 pr-14 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="button"
          onClick={toggleVisibility}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-xl"
        >
          {visible ? "🙈" : "👁️"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🔐</div>

          <h1 className="text-3xl font-bold text-slate-900">
            Change Password
          </h1>

          <p className="text-slate-500 mt-3">
            Keep your account secure by updating your password regularly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {passwordField(
            "Current Password",
            "current_password",
            showCurrent,
            () => setShowCurrent(!showCurrent),
            "Enter current password"
          )}

          {passwordField(
            "New Password",
            "new_password",
            showNew,
            () => setShowNew(!showNew),
            "Enter new password (minimum 8 characters)"
          )}

          {passwordField(
            "Confirm New Password",
            "confirm_password",
            showConfirm,
            () => setShowConfirm(!showConfirm),
            "Confirm your new password"
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>

        {message && (
          <div
            className={`mt-5 rounded-lg p-3 text-sm ${
              success
                ? "bg-green-50 border border-green-200 text-green-700"
                : "bg-red-50 border border-red-200 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <div className="mt-6 text-center border-t pt-5">
          <Link
            to="/dashboard"
            className="font-semibold text-blue-600 hover:text-blue-800"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;
