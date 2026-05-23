import React, { useEffect, useState } from "react";

function Task() {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/allTasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setTasks(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const addTask = async () => {
    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:3000/addTask",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            description,
          }),
        }
      );

      if (response.ok) {
        setTitle("");
        setDescription("");
        fetchTasks();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateTask = async (taskId, status) => {
    try {
      const response = await fetch(
        `http://localhost:3000/updateTask/${taskId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const response = await fetch(
        `http://localhost:3000/deleteTask/${taskId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );        

      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Welcome, {user?.userName}
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your tasks efficiently
          </p>
        </div>

        <button
          onClick={logout}
          className="border border-red-500 text-red-500 px-5 py-2 rounded-lg
          hover:bg-red-500 hover:text-white transition duration-300"
        >
          Logout
        </button>
      </div>

      {/* Add Task Card */}
      <div className="bg-white rounded-xl shadow-lg border p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Add New Task
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            placeholder="Task Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

        <button
          onClick={addTask}
          className="mt-4 border border-blue-600 text-blue-600 px-5 py-2 rounded-lg
          hover:bg-blue-600 hover:text-white transition duration-300"
        >
          Add Task
        </button>
      </div>

      {/* Task Table */}
      <div className="bg-white rounded-xl shadow-lg border overflow-hidden">

        <div className="p-5 border-b">
          <h2 className="text-2xl font-semibold">
            My Tasks
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">

            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left">ID</th>
                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Description</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>

              {tasks.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center p-8 text-gray-500"
                  >
                    No Tasks Available
                  </td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr
                    key={task.taskId}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-4">
                      {task.taskId}
                    </td>

                    <td className="p-4 font-medium">
                      {task.title}
                    </td>

                    <td className="p-4">
                      {task.description}
                    </td>

                    <td className="p-4">

                      <span
                        className={`px-3 py-1 rounded-full text-sm border
                        ${
                          task.status === "completed"
                            ? "border-green-500 text-green-600"
                            : "border-yellow-500 text-yellow-600"
                        }`}
                      >
                        {task.status}
                      </span>

                    </td>

                    <td className="p-4 flex gap-2">

                      {task.status !== "completed" && (
                        <button
                          onClick={() =>
                            updateTask(
                              task.taskId,
                              "completed"
                            )
                          }
                          className="border border-green-500 text-green-600 px-3 py-1 rounded-lg
                          hover:bg-green-500 hover:text-white transition duration-300"
                        >
                          Complete
                        </button>   
                      )}    

                      <button
                        onClick={() =>
                          deleteTask(task.taskId)
                        }
                        className="border border-red-500 text-red-500 px-3 py-1 rounded-lg
                        hover:bg-red-500 hover:text-white transition duration-300"
                      >
                        Delete
                      </button>

                    </td>
                  </tr>
                ))
              )}

            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}

export default Task;