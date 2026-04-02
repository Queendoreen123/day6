import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const response = await axios.post("https://buy-nest.morningnews1.com/signin", {
        email,
        password,
      });
      if (response.data?.error) {
        setError(response.data.error);
        setSuccess("");
      } else if (response.data?.message) {
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }
        setSuccess(response.data.message);
        setError("");
      } else {
        setError("");
        setSuccess("");
      }
    } catch (err) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
        setSuccess("");
      } else if (err.response?.data?.message) {
        setSuccess(err.response.data.message);
        setError("");
      } else {
        setError("");
        setSuccess("");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Sign In
        </h1>

        {/* Alerts for error and success */}
        {error && error !== "" && (
          <div className="flex items-center p-3 mb-4 rounded-lg bg-red-100 border border-red-400 text-red-700 text-sm font-semibold" role="alert">
            <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-12.728 12.728M5.636 5.636l12.728 12.728" />
            </svg>
            <span>{error}</span>
          </div>
        )}
        {success && success !== "" && (
         <div className="flex items-start p-3 mb-4 rounded-lg bg-green-100 border border-green-400 text-green-700 text-sm font-semibold" role="alert">
  <svg
    className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
  </svg>

  <div className="flex flex-col">
    <span>{success}</span>

    <span className="text-[9px] font-normal break-all">
      Token: {localStorage.getItem("token")}
    </span>
  </div>
</div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-1" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="john@example.com"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 mb-1" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="********"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Submit Button */}
          <button variant="outline" type="submit" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-4">
          Don't have an account? <a href="#" className="text-blue-500 hover:underline"></a>
          <Link to="/signup">sign Up</Link>
        </p>
      </div>
    </div>
  );
}
export default Signin;

// Duplicate import removed