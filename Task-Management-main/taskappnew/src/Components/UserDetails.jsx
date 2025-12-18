import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Phone } from "lucide-react";

const UserDetails = () => {
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const getUser = async () => {
    try {
      const res = await axios.get("http://localhost:7800/api/users/getOne", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
    } catch (err) {
      console.error(">>>>>>>error>>>", err);
    }
  };

  useEffect(() => {
    if (token) getUser();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f5f7fa] to-[#e4ecf5] p-6">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-gray-200 shadow-2xl rounded-3xl overflow-hidden">

        {/* Header */}
        <div className="relative h-36 bg-gradient-to-r from-indigo-500 to-purple-500">
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
            <div className="h-24 w-24 rounded-full bg-white shadow-lg flex items-center justify-center">
              <User size={38} className="text-indigo-500" />
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="pt-16 px-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            {user.name}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Task Management Profile
          </p>
        </div>

        {/* Details */}
        <div className="px-8 py-6 space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-200">
            <User className="text-indigo-500" />
            <div>
              <p className="text-xs text-gray-400">Full Name</p>
              <p className="text-sm font-medium text-gray-700">
                {user.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-200">
            <Mail className="text-purple-500" />
            <div>
              <p className="text-xs text-gray-400">Email Address</p>
              <p className="text-sm font-medium text-gray-700">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-200">
            <Phone className="text-green-500" />
            <div>
              <p className="text-xs text-gray-400">Phone Number</p>
              <p className="text-sm font-medium text-gray-700">
                {user.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-5 bg-gray-50 border-t border-gray-200 flex justify-between">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 text-sm font-medium rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
          >
            Back
          </button>

          <span className="text-xs text-gray-400 self-center">
            Secure Profile View
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
