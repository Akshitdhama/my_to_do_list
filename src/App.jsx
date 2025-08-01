import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/home";
import CompletedTasks from "./components/complete";

function App() {
  return (
    
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 font-sans px-4 py-10">


    <div className="min-h-screen bg-gradient-to-br from-indigo-200 to-blue-200 font-sans px-4 py-10">
      <nav className="flex justify-center gap-6 text-lg font-semibold mb-10">
        <Link to="/" className="text-blue-800 hover:underline">🏠 All Tasks</Link>
        <Link to="/completed" className="text-green-700 hover:underline">✅ Completed Tasks</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/completed" element={<CompletedTasks />} />
      </Routes>
    </div>
    </div>
  );
}

export default App;
