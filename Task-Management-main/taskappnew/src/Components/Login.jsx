import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import useDarkMode from "./CustomHook"; 

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const [isDark, toggleDarkMode] = useDarkMode();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:7800/api/users/login", {
        email,
        password,
      });

      if (res.status === 200) {
        alert("Login successfully");
        console.log(">>>>>>res.data>>>>>>", res.data);
        console.log(">>>>>>>res.data.token>>>>>>>>", res.data.token);

        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("token", res.data.token);

        navigate("/dashboard");
      }
    } catch (err) {
      console.error(">>>>>>>>err>>>>>>", err);
    }
  };

 return (
  <div
    className={`min-h-screen flex items-center justify-center relative overflow-hidden ${
      isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
    }`}
  >
    {/* Background decorations */}
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-80"></div>
    <div className="absolute top-24 left-24 w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>
    <div className="absolute bottom-24 right-24 w-96 h-96 bg-black/20 rounded-full blur-3xl"></div>

    {/* Login Card */}
    <form
      onSubmit={handleSubmit}
      className={`relative z-10 w-full max-w-md p-8 rounded-3xl shadow-2xl backdrop-blur-xl border ${
        isDark
          ? "bg-gray-800/80 border-gray-700"
          : "bg-white/80 border-gray-200"
      }`}
    >
      {/* Header */}
      <h2 className="text-3xl font-bold text-center mb-2">
        Welcome Back 👋
      </h2>
      <p className="text-center text-sm text-gray-400 mb-6">
        Login to your Task Manager
      </p>

      {/* Dark Mode Toggle */}
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={toggleDarkMode}
          className={`px-3 py-1 text-xs rounded-lg transition ${
            isDark
              ? "bg-gray-700 text-gray-200"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {isDark ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Email */}
      <div className="mb-4">
        <label className="text-sm mb-1 block text-gray-500">
          Email Address
        </label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition ${
            isDark
              ? "bg-gray-700 border-gray-600 text-white focus:ring-indigo-500"
              : "bg-white border-gray-300 focus:ring-indigo-400"
          }`}
        />
      </div>

      {/* Password */}
      <div className="mb-6">
        <label className="text-sm mb-1 block text-gray-500">
          Password
        </label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition ${
            isDark
              ? "bg-gray-700 border-gray-600 text-white focus:ring-indigo-500"
              : "bg-white border-gray-300 focus:ring-indigo-400"
          }`}
        />
      </div>

      {/* Button */}
      <button
        className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition shadow-lg"
      >
        Login
      </button>

      {/* Footer */}
      <p className="text-center text-sm mt-5 text-gray-400">
        Don’t have an account?{" "}
        <Link
          to="/sign"
          className="text-indigo-500 hover:underline font-medium"
        >
          Sign Up
        </Link>
      </p>
    </form>
  </div>
);

};

export default Login;
