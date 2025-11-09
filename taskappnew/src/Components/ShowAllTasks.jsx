import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomHook from "./CustomHook";

const ShowAllTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDates, setFilterDates] = useState({ assignedDate: "", deadline: "" });
  const [loading, setLoading] = useState(true);
  const [openSubtasks, setOpenSubtasks] = useState({});
  const { id } = useParams();
  const token = localStorage.getItem("token");
  const [isDark, toggleDarkMode] = CustomHook();

  const getAllTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:7800/api/task/getOne/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = Array.isArray(res.data) ? res.data : [res.data];
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (taskId, newStatus) => {
    try {
      await axios.post(
        `http://localhost:7800/api/task/updateS`,
        { taskId, status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      getAllTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const updateSubtaskStatus = async (subtaskId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:7800/api/subtask/update/${subtaskId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      getAllTasks();
    } catch (error) {
      console.error("Error updating subtask:", error);
    }
  };

  const sortByStatus = async (selectedStatus) => {
    setFilterStatus(selectedStatus);
    if (!selectedStatus) return getAllTasks();
    try {
      const res = await axios.post(
        `http://localhost:7800/api/task/sortBystatus/${id}`,
        { status: selectedStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks(res.data);
    } catch (error) {
      console.error("Error sorting by status:", error);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilterDates((prev) => ({ ...prev, [name]: value }));
  };

  const sortByDate = async () => {
    const { assignedDate, deadline } = filterDates;
    if (!assignedDate || !deadline) {
      alert("Please select both start and end dates");
      return;
    }
    try {
      const res = await axios.post(
        `http://localhost:7800/api/task/sortByDate/${id}`,
        { assignedDate, deadline },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks(res.data);
    } catch (error) {
      console.error("Error sorting by date:", error);
    }
  };

  const showsubtask = async (taskId) => {
    if (openSubtasks[taskId]) {
      setOpenSubtasks((prev) => {
        const newState = { ...prev };
        delete newState[taskId];
        return newState;
      });
      return;
    }
    try {
      const res = await axios.get(`http://localhost:7800/api/subtask/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOpenSubtasks((prev) => ({
        ...prev,
        [taskId]: res.data || [],
      }));
    } catch (error) {
      console.error("Error fetching subtasks:", error);
      setOpenSubtasks((prev) => ({ ...prev, [taskId]: [] }));
    }
  };

  useEffect(() => {
    if (token) getAllTasks();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg animate-pulse">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-start p-6 ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row w-full justify-between items-center mb-6 gap-4">
        <h1 className="text-2xl font-semibold text-center md:text-left">
          All Tasks for Selected User
        </h1>
        <button
          className="px-3 py-1 border rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          onClick={toggleDarkMode}
        >
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6 w-full items-end">
        <div>
          <label className="block text-sm mb-1">Filter by Status</label>
          <select
            value={filterStatus}
            onChange={(e) => sortByStatus(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="">All</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label className="block text-sm mb-1">From</label>
          <input
            type="date"
            name="assignedDate"
            value={filterDates.assignedDate}
            onChange={handleFilterChange}
            className="border px-2 py-1 rounded"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">To</label>
          <input
            type="date"
            name="deadline"
            value={filterDates.deadline}
            onChange={handleFilterChange}
            className="border px-2 py-1 rounded"
          />
        </div>

        <button
          onClick={sortByDate}
          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
        >
          Filter by Date
        </button>
      </div>

      {/* Tasks */}
      {tasks.length === 0 ? (
        <p className="text-center mt-10">No tasks found for this user.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 w-full">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="border p-4 rounded-lg shadow-md hover:shadow-lg transition bg-white dark:bg-gray-800"
            >
              <h2 className="text-lg font-medium mb-2">{task.task}</h2>
              <p className="text-sm mb-1">
                <strong>Assigned:</strong>{" "}
                {task.assignedDate ? new Date(task.assignedDate).toLocaleDateString() : "N/A"}
              </p>
              <p className="text-sm mb-2">
                <strong>Deadline:</strong>{" "}
                {task.deadline ? new Date(task.deadline).toLocaleDateString() : "N/A"}
              </p>

              {/* Status */}
              <div className="flex flex-wrap gap-2 items-center mb-3">
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    task.status === "Completed" ? "bg-green-200" : "bg-yellow-200"
                  }`}
                >
                  {task.status}
                </span>

                <button
                  onClick={() => updateStatus(task._id, "Completed")}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Mark Completed
                </button>

                {task.status !== "Completed" && new Date(task.deadline) < new Date() && (
                  <span className="px-2 py-1 rounded bg-red-200 text-red-800 text-sm">
                    Overdue
                  </span>
                )}
              </div>

              {/* Subtasks */}
              <button
                onClick={() => showsubtask(task._id)}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 mb-2"
              >
                {openSubtasks[task._id] ? "Hide Subtasks" : "Show Subtasks"}
              </button>

              {openSubtasks[task._id] && (
                <div className="mt-3 space-y-2">
                  {openSubtasks[task._id].length === 0 ? (
                    <p>No subtasks found</p>
                  ) : (
                    openSubtasks[task._id].map((subtask, index) => (
                      <div
                        key={index}
                        className="border p-2 rounded flex justify-between items-center bg-gray-50 dark:bg-gray-700"
                      >
                        <span>{subtask.name}</span>
                        <span
                          className={`text-sm px-2 py-1 rounded ${
                            subtask.status === "Completed" ? "bg-green-200" : "bg-yellow-200"
                          }`}
                        >
                          {subtask.status}
                        </span>
                        {subtask.status !== "Completed" && new Date(subtask.deadline) < new Date() && (
                          <span className="px-2 py-1 rounded bg-red-200 text-red-800 text-sm">
                            Overdue
                          </span>
                        )}
                        <button
                          onClick={() => updateSubtaskStatus(subtask._id, "Completed")}
                          className="bg-green-500 text-white px-2 py-1 rounded text-sm hover:bg-green-600"
                        >
                          Done
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShowAllTasks;
