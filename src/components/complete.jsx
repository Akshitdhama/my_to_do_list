import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleInputChange = (e) => {
    setTask(e.target.value);
  };

  const handleAddTask = () => {
    if (task.trim() !== "") {
      const newTask = {
        text: task,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks([...tasks, newTask]);
      setTask("");
    }
  };

  const completeTaskAndRedirect = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = true;
    setTasks(updatedTasks);

    // Short delay for state to update before redirecting
    setTimeout(() => {
      navigate("/completed");
    }, 200);
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  return (
   <div className="backdrop-blur-lg bg-white/30 shadow-2xl rounded-2xl w-full max-w-md mx-auto p-6 border border-white/50">



    <div className="bg-white shadow-xl rounded-2xl w-full max-w-md mx-auto p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">📝 My To-Do List</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={task}
          onChange={handleInputChange}
          placeholder="Add a task..."
          className="flex-grow border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleAddTask}
          className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition font-medium"
        >
          Add
        </button>
      </div>

      <ul className="space-y-3 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300">
        {tasks.map((task, index) =>
          !task.completed ? (
            <li
              key={index}
              className="p-4 rounded-xl bg-gray-50 text-gray-800 shadow-sm transition hover:shadow-md"
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-lg">{task.text}</span>
                <button
                  onClick={() => deleteTask(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  ❌
                </button>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-gray-400 italic">
                  Added: {formatDate(task.createdAt)}
                </span>
                <button
                  onClick={() => completeTaskAndRedirect(index)}
                  className="text-sm text-white bg-green-500 px-3 py-1 rounded-xl hover:bg-green-600"
                >
                  ✅ Complete
                </button>
              </div>
            </li>
          ) : null
        )}
      </ul>
    </div>
    </div>
  );
}

export default Home;
