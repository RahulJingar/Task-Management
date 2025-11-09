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
      className={`flex justify-center items-center h-screen ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <form
        onSubmit={handleSubmit}
        className={`p-6 rounded border w-full max-w-sm ${
          isDark
            ? "bg-gray-800 border-gray-700"
            : "bg-white border-gray-200"
        }`}
      >
        <h2 className="text-xl font-semibold text-center mb-4">Login</h2>

        <div className="flex justify-end mb-3">
          <button
            type="button"
            onClick={toggleDarkMode}
            className={`px-2 py-1 text-sm rounded ${
              isDark ? "bg-gray-600" : "bg-gray-300"
            }`}
          >
            {isDark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full mb-3 px-3 py-2 border rounded focus:outline-none ${
            isDark ? "bg-gray-700 border-gray-600 text-white" : ""
          }`}
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`w-full mb-4 px-3 py-2 border rounded focus:outline-none ${
            isDark ? "bg-gray-700 border-gray-600 text-white" : ""
          }`}
        />

        <button
          className={`w-full py-2 rounded hover:opacity-90 ${
            isDark ? "bg-blue-600 text-white" : "bg-blue-500 text-white"
          }`}
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-400 mt-3">
          <Link
            to="/sign"
            className={`underline ${
              isDark ? "text-blue-400" : "text-blue-600"
            }`}
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
