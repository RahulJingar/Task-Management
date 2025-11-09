// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Giver = () => {
//   const [users, setUser] = useState([]);
//   const token = localStorage.getItem("token");
//   const navigate = useNavigate();

//   const fetchUsers = async () => {
//     const res = await axios.get("http://localhost:7800/api/users/getAll", {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     setUser(res.data);
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [token]);

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
//         All Users
//       </h1>
//       <div className="grid gap-4">
//         {users.map((item) => (
//           <div
//             key={item._id}
//             className="bg-white shadow p-4 rounded border border-gray-200"
//           >
//             <p><strong>ID:</strong> {item._id}</p>
//             <p><strong>Name:</strong> {item.name}</p>
//             <p><strong>Email:</strong> {item.email}</p>
//             <p><strong>Phone:</strong> {item.phone}</p>
//             <button
//               onClick={() => navigate(`/giver/${item._id}`)}
//               className="mt-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
//             >
//               View Tasks
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Giver;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Giver = () => {
  const [tasksCount, setTasksCount] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ task: "", assignedTo: "", deadline: "" });
  const navigate = useNavigate();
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
    <div
      className="p-8 min-h-screen transition-all"
    >
      <div className="flex justify-between items-center mb-8">
        
      
      </div>

      <div className="flex items-center mb-6">
        <div className="relative w-full md:w-1/3">
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search task by name..."
            className="w-full pl-3 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTasks.length === 0 ? (
          <p className="text-gray-500 text-center col-span-full">No tasks found.</p>
        ) : (
          filteredTasks.map((task) => (
            <div
              className="p-5 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all"
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  {task.name}
                </h2>
                <span
                  className="text-sm font-medium"
                >
                  {task.totalTasks} Tasks
                </span>
              </div>
              <button
                onClick={() => navigate(`/showTasks/${task.userId}`)}
                className="w-full mt-2 bg-blue-500 text-white py-2 rounded-lg hover:opacity-90 transition-transform transform hover:scale-105"
              >
                Show Tasks
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Giver;
