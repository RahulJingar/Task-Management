import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CustomHook from "./CustomHook";
import Draggable from "react-draggable";

const TaskPage = () => {
  const [tasksCount, setTasksCount] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ task: "", assignedTo: "", deadline: "" });
  const navigate = useNavigate();
  const [isDark, toggleDarkMode] = CustomHook();
  const token = localStorage.getItem("token");

  const userTasks = async () => {
    try {
      const res = await axios.get("http://localhost:7800/api/task/gta", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasksCount(res.data);
      setFilteredTasks(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:7800/api/users/getAll", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:7800/api/task/createUser",
        { ...formData },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Task created successfully!");
      setShowModal(false);
      setFormData({ task: "", assignedTo: "", deadline: "" });
      userTasks();
    } catch (error) {
      console.error("Error creating task:", error);
      alert("Failed to create task");
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    const filtered = tasksCount.filter((task) =>
      task.name.toLowerCase().includes(value)
    );
    setFilteredTasks(filtered);
  };

  useEffect(() => {
    fetchUsers();
    userTasks();
  }, [token]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg animate-pulse">Loading tasks...</p>
      </div>
    );

  return (
    <div className={`min-h-screen p-6 ${isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>
      
      {/* ---------- Top Header Section ---------- */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold text-white">Trello</h1>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Search Bar */}
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search task by name..."
            className="px-4 py-2 w-full md:w-290 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Create Button */}
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition-transform transform hover:scale-105"
          >
            Create
          </button>

          {/* Dark Mode Button */}
          <button
            onClick={toggleDarkMode}
            className="px-3 py-2 text-sm border rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {isDark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTasks.length === 0 ? (
          <p className="text-gray-500 text-center col-span-full">No tasks found.</p>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task._id}
              className={`p-5 rounded-2xl border shadow hover:shadow-lg hover:border-5 h-80 transition bg-white dark:bg-gray-800 border-gray-200`}
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold">{task.name}</h2>
                <span className="text-sm font-medium">{task.totalTasks} Tasks</span>
              </div>
              <button
                onClick={() => navigate(`/showTasks/${task.userId}`)}
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-transform transform hover:scale-105 mt-50"
              >
                Show Tasks
              </button>
            </div>
          ))
        )}
      </div>

      {/* ---------- Modal ---------- */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 w-96 relative animate-fadeIn">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-black dark:hover:text-white"
            >
              X
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center">Assign Task</h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-1">Task Name</label>
                <input
                  type="text"
                  name="task"
                  value={formData.task}
                  onChange={handleFormChange}
                  required
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Assign To</label>
                <select
                  name="assignedTo"
                  value={formData.assignedTo}
                  onChange={handleFormChange}
                  required
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select User</option>
                  {users.map((user) => (
                    <option key={user._id} value={user._id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Deadline</label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleFormChange}
                  required
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <button className="w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800 transition-transform transform hover:scale-105">
                Create Task
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskPage;
