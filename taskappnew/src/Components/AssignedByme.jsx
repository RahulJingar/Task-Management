import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AssignedByme = () => {
  const [tasksbyme, setTasksbyme] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [search, setSearch] = useState("");
  const token = localStorage.getItem("token");

  const [edittaskname, setedittaskname] = useState("");
  const [editdeadline, seteditdeadline] = useState("");
  const [editid, seteditid] = useState("");
  const [open, setOpen] = useState(false);

  const [opensub, setOpensub] = useState(false);
  const [subTaskName, setSubTaskName] = useState("");
  const [subDeadline, setSubDeadline] = useState("");
  const [subStatus, setSubStatus] = useState("Pending");
  const [parentTaskId, setParentTaskId] = useState("");

  const [Showsubtask, setShowsubtask] = useState([]);

 

  const fetchTasksByme = async () => {
    try {
      const res = await axios.get("http://localhost:7800/api/task/assignedbyme", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasksbyme(res.data);
      setFilteredTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const updateStatus = async (taskId, newStatus) => {
    try {
      setTasksbyme((prev) =>
        prev.map((task) =>
          task._id === taskId ? { ...task, status: newStatus } : task
        )
      );
      setFilteredTasks((prev) =>
        prev.map((task) =>
          task._id === taskId ? { ...task, status: newStatus } : task
        )
      );
      await axios.post(
        "http://localhost:7800/api/task/updateS",
        { taskId, status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasksByme();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    const filtered = tasksbyme.filter((task) =>
      task.task.toLowerCase().includes(value)
    );
    setFilteredTasks(filtered);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:7800/api/task/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasksByme();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  useEffect(() => {
    fetchTasksByme();
  }, [token]);

  const handleEdit = (taskid) => {
    const findTask = tasksbyme.find((task) => task._id === taskid);
    if (findTask) {
      setedittaskname(findTask.task);
      seteditdeadline(findTask.deadline?.split("T")[0]);
      seteditid(findTask._id);
      setOpen(true);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:7800/api/task/taskUpdate/${editid}`,
        { task: edittaskname, deadline: editdeadline },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOpen(false);
      fetchTasksByme();
    } catch (error) {
      console.log(error);
    }
  };

  const handleOpenSubtask = (taskId) => {
    setParentTaskId(taskId);
    setSubTaskName("");
    setSubDeadline("");
    setSubStatus("Pending");
    setOpensub(true);
  };

  const handleAddSubtask = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:7800/api/subtask/add",
        {
          parentTask: parentTaskId,
          name: subTaskName,
          deadline: subDeadline,
          status: subStatus,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOpensub(false);
      fetchTasksByme();
    } catch (error) {
      console.error("Error adding subtask:", error);
      alert("Failed to add subtask");
    }
  };

  const updateSubtaskStatus = async (subtaskId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:7800/api/subtask/update/${subtaskId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasksByme();
    } catch (error) {
      console.error("Error updating subtask:", error);
    }
  };

  const deleteSubtask = async (subtaskId) => {
    try {
      await axios.delete(`http://localhost:7800/api/subtask/delete/${subtaskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasksByme();
    } catch (error) {
      console.error("Error deleting subtask:", error);
    }
  };

  const fetchSubtask = async (taskId) => {
    try {
      const res = await axios.get(`http://localhost:7800/api/subtask/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setShowsubtask(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <h1
        className="text-2xl font-semibold mb-4 text-center"
      >
        Assigned By Me
      </h1>

      <input
        type="text"
        placeholder="Search task..."
        value={search}
        onChange={handleSearch}
        className="w-full p-2 border rounded mb-4"
      />

      <div className="grid gap-4">
        {filteredTasks.map((task) => (
          <div
            key={task._id}
            className="p-4 bg-white shadow rounded-md flex flex-col gap-2"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg">{task.task}</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(task._id)}
                  className="text-blue-600"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  className="text-red-600"
                >
                  🗑️
                </button>
              </div>
            </div>

            <p>Deadline: {task.deadline?.split("T")[0]}</p>
            <p>Status: {task.status}</p>

            <div className="flex gap-2">
              <button
                onClick={() => updateStatus(task._id, "Completed")}
                className="bg-green-500 text-white px-2 py-1 rounded"
              >
                Mark Complete
              </button>
              <button
                onClick={() => updateStatus(task._id, "Pending")}
                className="bg-yellow-500 text-white px-2 py-1 rounded"
              >
                Mark Pending
              </button>
              <button
                onClick={() => handleOpenSubtask(task._id)}
                className="bg-blue-500 text-white px-2 py-1 rounded"
              >
                + Subtask
              </button>
              <button
                onClick={() => fetchSubtask(task._id)}
                className="bg-gray-600 text-white px-2 py-1 rounded"
              >
                🔽 View Subtasks
              </button>
            </div>

            {Showsubtask.length > 0 && (
              <div className="pl-4 mt-2 border-l">
                {Showsubtask.map((sub) => (
                  <div
                    key={sub._id}
                    className="flex justify-between items-center p-2 bg-gray-50 rounded mb-1"
                  >
                    <div>
                      <p>{sub.name}</p>
                      <small>
                        Deadline: {sub.deadline?.split("T")[0]} | Status:{" "}
                        {sub.status}
                      </small>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          updateSubtaskStatus(sub._id, "Completed")
                        }
                        className="text-green-600"
                      >
                        ✅
                      </button>
                      <button
                        onClick={() => deleteSubtask(sub._id)}
                        className="text-red-600"
                      >
                        ❌
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded shadow-md w-80">
            <h3 className="font-semibold mb-2">Edit Task</h3>
            <form onSubmit={handleUpdate} className="flex flex-col gap-2">
              <input
                type="text"
                value={edittaskname}
                onChange={(e) => setedittaskname(e.target.value)}
                className="border p-2 rounded"
              />
              <input
                type="date"
                value={editdeadline}
                onChange={(e) => seteditdeadline(e.target.value)}
                className="border p-2 rounded"
              />
              <button
                type="submit"
                className="bg-green-600 text-white p-2 rounded"
              >
                Update
              </button>
              <button
                onClick={() => setOpen(false)}
                className="bg-red-500 text-white p-2 rounded"
              >
                Close
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Subtask Modal */}
      {opensub && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded shadow-md w-80">
            <h3 className="font-semibold mb-2">Add Subtask</h3>
            <form onSubmit={handleAddSubtask} className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="Subtask name"
                value={subTaskName}
                onChange={(e) => setSubTaskName(e.target.value)}
                className="border p-2 rounded"
              />
              <input
                type="date"
                value={subDeadline}
                onChange={(e) => setSubDeadline(e.target.value)}
                className="border p-2 rounded"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white p-2 rounded"
              >
                Add
              </button>
              <button
                onClick={() => setOpensub(false)}
                className="bg-red-500 text-white p-2 rounded"
              >
                Close
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignedByme;
