import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "", // changed from email
    password: "",
    role: "customer", // default role
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // Pick correct URL based on role
      let url = "";
      switch (formData.role) {
        case "admin":
          url = "/admin/login";
          break;
        case "manager":
          url = "/eventmanager/login";
          break;
        case "owner":
          url = "/theatreowner/login";
          break;
        default:
          url = "/customer/login";
      }

      const res = await API.post(url, {
        username: formData.username, // send username
        password: formData.password,
      });

      // Save token + user in localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setMessage("Login successful! Redirecting...");

      // Redirect based on role
      setTimeout(() => {
        if (formData.role === "admin") {
          navigate("/");
        } else if (formData.role === "owner") {
          navigate("/");
        } else if (formData.role === "manager") {
          navigate("/");
        } else {
          navigate("/");
        }
      }, 1500);
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      <div className="w-full max-w-md bg-gray-900 p-6 rounded-lg shadow-md text-white">
        {/* Back + Home */}
        <div className="flex justify-between mb-4">
          <button onClick={() => navigate(-1)} className="text-sm text-blue-400 hover:underline">
            ← Back
          </button>
          <button onClick={() => navigate("/")} className="text-sm text-green-400 hover:underline">
            Home
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-center text-blue-400">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role Selection */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full p-2 border rounded bg-gray-800 text-white"
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="owner">Owner</option>
          </select>

          {/* Username */}
          <input
            name="username"
            type="text"
            placeholder="Username"
            onChange={handleChange}
            className="w-full p-2 border rounded bg-gray-800 text-white placeholder-gray-400"
            required
          />

          {/* Password */}
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-2 border rounded bg-gray-800 text-white placeholder-gray-400"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Message */}
        {message && <p className="mt-4 text-center text-sm text-red-400">{message}</p>}

        {/* Sign Up */}
        <p className="mt-4 text-center text-sm text-gray-300">
          Don’t have an account?{" "}
          <button onClick={() => navigate("/signup")} className="text-blue-400 hover:underline">
            Sign up here
          </button>
        </p>
      </div>
    </div>
  );
}
