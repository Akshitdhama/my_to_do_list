import { useState, useEffect } from "react";

function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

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

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const formatDateTime = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <>
      <div className="backdrop-blur-lg bg-white/30 shadow-2xl rounded-2xl w-full max-w-md mx-auto p-6 border border-white/50">
        <div className="bg-white shadow-xl rounded-2xl w-full max-w-md mx-auto p-9">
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
        </div>

        <ul className="max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300 mt-7">
          {tasks.map((t, index) => (
            <li
              key={index}
              className={`p-4 rounded-xl flex flex-col transition shadow-sm hover:shadow-lg mt-2 ${
                t.completed
                  ? "bg-green-100 text-gray-500 line-through"
                  : "bg-gray-50 text-gray-800"
              }`}
            >
              <div className="flex justify-between items-center mt-2">
                <span
                  onClick={() => toggleTask(index)}
                  className="cursor-pointer text-lg flex items-center gap-2"
                >
                  ✅ {t.text}
                </span>
                <button
                  onClick={() => deleteTask(index)}
                  className="text-red-500 hover:text-red-700 transition text-lg"
                >
                  ❌
                </button>
              </div>
              <span className="text-xs text-gray-500 mt-1 italic">
                Added on: {formatDateTime(t.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Signature */}
      <div className="fixed bottom-2 right-5 text-xs text-gray-1000 italic">
        Made by Akshit Dhama
      </div>
    </>
  );
}

export default Home;
