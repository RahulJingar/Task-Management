import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CustomHook from "./CustomHook"; // Dark mode custom hook

const ResetPassword = () => {
  const [form, setForm] = useState({ email: "", oldPassword: "", newPassword: "" });
  const [error, setError] = useState({});
  const navigate = useNavigate();
  const [isDark, toggleDarkMode] = CustomHook();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!form.email) errors.email = "Email is required";
    if (!form.oldPassword) errors.oldPassword = "Old password is required";
    if (!form.newPassword) errors.newPassword = "New password is required";
    if (Object.keys(errors).length) return setError(errors);
    setError({});

    try {
      const res = await axios.post("http://localhost:7800/api/users/reset-password", form);
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col justify-center items-center p-4 transition-colors duration-500 ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Dark/Light Toggle Button */}
      <div className="absolute top-4 right-4">
        <button
          onClick={toggleDarkMode}
          className={`px-4 py-2 rounded border-2 font-medium transition-colors mt-12 duration-300 ${
            isDark
              ? "border-white bg-black text-white hover:bg-gray-800"
              : "border-black bg-white text-black hover:bg-gray-200"
          }`}
        >
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className={`w-full max-w-md p-8 rounded-lg shadow-lg space-y-4 transition-colors duration-500 ${
          isDark ? "bg-gray-800" : "bg-white"
        }`}
      >
        <h2 className="text-2xl font-bold text-center mb-4">Reset Password</h2>

        <div className="flex flex-col">
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors duration-300 ${
              isDark
                ? "border-gray-600 bg-gray-700 text-white focus:ring-indigo-400"
                : "border-gray-300 bg-white text-black focus:ring-indigo-500"
            }`}
          />
          {error.email && <p className="text-red-500 text-sm mt-1">{error.email}</p>}
        </div>

        <div className="flex flex-col">
          <input
            type="password"
            name="oldPassword"
            placeholder="Enter old password"
            value={form.oldPassword}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors duration-300 ${
              isDark
                ? "border-gray-600 bg-gray-700 text-white focus:ring-indigo-400"
                : "border-gray-300 bg-white text-black focus:ring-indigo-500"
            }`}
          />
          {error.oldPassword && <p className="text-red-500 text-sm mt-1">{error.oldPassword}</p>}
        </div>

        <div className="flex flex-col">
          <input
            type="password"
            name="newPassword"
            placeholder="Enter new password"
            value={form.newPassword}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors duration-300 ${
              isDark
                ? "border-gray-600 bg-gray-700 text-white focus:ring-indigo-400"
                : "border-gray-300 bg-white text-black focus:ring-indigo-500"
            }`}
          />
          {error.newPassword && <p className="text-red-500 text-sm mt-1">{error.newPassword}</p>}
        </div>

        <button
          type="submit"
          className={`w-full py-2 rounded-md font-semibold transition-colors duration-300 ${
            isDark
              ? "bg-indigo-600 hover:bg-indigo-500 text-white"
              : "bg-indigo-600 hover:bg-indigo-700 text-white"
          }`}
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
