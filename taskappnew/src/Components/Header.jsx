import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [getuser, setGetUser] = useState({});
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const getUser = async () => {
    try {
      const res = await axios.get("http://localhost:7800/api/users/getOne", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGetUser(res.data);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  useEffect(() => {
    if (token) getUser();
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <nav className="flex justify-between items-center py-3 px-5">
        <Link to="/" className="text-xl font-bold text-blue-600">
          Task Manager
        </Link>

        {token ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="border px-3 py-1 rounded text-gray-700 bg-gray-100"
            >
              {getuser?.name || "User"} ▼
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white border rounded">
                <Link
                  to="/profile"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => setDropdownOpen(false)}
                >
                  Profile
                </Link>

                <Link
                  to="/rp"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => setDropdownOpen(false)}
                >
                  Reset Password
                </Link>

                <Link
                  to="/abym"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => setDropdownOpen(false)}
                >
                  Tasks Assigned By Me
                </Link>

                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 text-red-600 border-t hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex gap-4">
            <Link to="/login" className="text-gray-700">
              Login
            </Link>
            <Link to="/sign" className="text-gray-700">
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
