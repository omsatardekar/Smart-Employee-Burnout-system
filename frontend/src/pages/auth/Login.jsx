import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../api/auth.api";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const user = await login(formData);

      if (user.role === "HR") {
        navigate("/dashboard/hr");
      } else if (user.role === "MANAGER") {
        navigate("/dashboard/manager");
      } else {
        navigate("/dashboard/employee");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center px-6">

      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative w-full max-w-5xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl grid md:grid-cols-2 overflow-hidden">

        {/* ================= LEFT BRAND PANEL ================= */}
        <div className="hidden md:flex flex-col justify-center p-12 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
          <span className="inline-block mb-6 px-4 py-2 rounded-md bg-white/10 text-sm font-semibold tracking-wide">
            Workforce Intelligence
          </span>

          <h1 className="text-4xl font-extrabold mb-6">
            Smart Workforce
          </h1>

          <p className="text-lg opacity-90 leading-relaxed">
            Secure access for Employees, Managers, and HR teams to monitor
            workload, detect burnout, and improve performance.
          </p>

          <div className="mt-10 text-sm opacity-80">
            Built for modern organizations
          </div>
        </div>

        {/* ================= RIGHT LOGIN FORM ================= */}
        <div className="p-10 md:p-12 text-gray-800">

          <Link
            to="/"
            className="text-sm font-medium text-gray-600 hover:text-blue-600 hover:underline"
          >
            ← Back to Home
          </Link>

          <h2 className="text-3xl font-extrabold mt-8 mb-2">
            Welcome Back
          </h2>

          <p className="text-gray-600 mb-8">
            Login to access your dashboard
          </p>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={submitHandler} className="space-y-6">

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 p-3 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="w-full border border-gray-300 p-3 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg text-white font-semibold text-lg transition shadow-lg ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="text-xs text-gray-500 mt-8 text-center">
            Authorized access only for registered users
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
