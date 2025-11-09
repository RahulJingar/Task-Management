import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Phone, Calendar, Hash } from "lucide-react";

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
    <div className="min-h-screen flex items-center justify-center  from-[#faf8f5] p-6">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-sm border border-[#e6e0d8] shadow-xl rounded-3xl overflow-hidden transition-all hover:shadow-2xl">
        <div
          className="h-32 w-full"
          style={{
            background: `linear-gradient(135deg, var(--theme), #f0e7db 80%)`,
          }}
        ></div>

        <div className="px-8 -mt-12 flex flex-col items-center text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mt-4">
            {user.name}
          </h2>
          <p className="text-sm text-gray-500 mb-6 tracking-wide">
            Profile Overview
          </p>
        </div>

        <div className="px-8 pb-8 space-y-4 text-gray-700">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
            <p>{`Name: ${user.name}`}</p>
          </div>

          <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
            <p>{`Email: ${user.email}`}</p>
          </div>

          <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
            <p>{`Phone: ${user.phone}`}</p>
          </div>

          <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
            <p>{`Age: ${user.age}`}</p>
          </div>

          <div className="flex items-center gap-3 border-b border-gray-100 pb-3"></div>
        </div>

        <div className="flex justify-between items-center px-8 py-5 bg-[#fdfaf7] border-t border-[#eee6da]">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
