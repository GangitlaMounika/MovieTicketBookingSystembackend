import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    mobileno: "",
    location: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      
      const res = await API.post("/customer/register", formData);

      setMessage(res.data.message || "Signup successful! You can now login.");

      // ✅ Redirect to login after success
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      <div className="w-full max-w-md bg-gray-900 p-6 rounded-lg shadow-md text-white">
        {/* Navigation */}
        <div className="flex justify-between mb-4">
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-blue-400 hover:underline"
          >
            ← Back
          </button>
          <button
            onClick={() => navigate("/")}
            className="text-sm text-green-400 hover:underline"
          >
            Home
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-center text-blue-400">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            value={formData.name}
            className="w-full p-2 border rounded bg-gray-800 text-white placeholder-gray-400"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            value={formData.email}
            className="w-full p-2 border rounded bg-gray-800 text-white placeholder-gray-400"
            required
          />
          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            value={formData.username}
            className="w-full p-2 border rounded bg-gray-800 text-white placeholder-gray-400"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            value={formData.password}
            className="w-full p-2 border rounded bg-gray-800 text-white placeholder-gray-400"
            required
          />
          <input
            name="mobileno"
            placeholder="Phone Number"
            onChange={handleChange}
            value={formData.mobileno}
            className="w-full p-2 border rounded bg-gray-800 text-white placeholder-gray-400"
            required
          />
          <input
            name="location"
            placeholder="Location"
            onChange={handleChange}
            value={formData.location}
            className="w-full p-2 border rounded bg-gray-800 text-white placeholder-gray-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm text-red-400">{message}</p>
        )}

        <p className="mt-4 text-center text-sm text-gray-300">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-blue-400 hover:underline"
          >
            Login here
          </button>
        </p>
      </div>
    </div>
  );
}
