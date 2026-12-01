import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

function Dashboard() {
  const [user, setUser] = useState(null);   // logged in user
  const [task, setTask] = useState("");     // input value
  const [tasks, setTasks] = useState([]);   // list of all tasks
  const [error, setError] = useState("");   // validation error
  const navigate = useNavigate();

  useEffect(() => {
    // ask Firebase if a user is logged in
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);               // keep the user
      } else {
        navigate("/login");                 // not logged in, go to login
      }
    });
    return () => unsubscribe();             // stop listener when page closes
  }, []);

  const addTask = (e) => {
    e.preventDefault();
    if (task.trim() === "") {               // empty task validation
      setError("Task cannot be empty");
      return;
    }
    setTasks([...tasks, task]);             // old list + new task
    setTask("");                            // clear input
    setError("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((t, i) => i !== index)); // keep all except this index
  };

  const handleLogout = async () => {
    await signOut(auth);                    // logout from Firebase
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100 px-4 py-10">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Tasks</h1>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
          <button onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">
            Logout
          </button>
        </div>

        <form onSubmit={addTask} className="flex gap-2">
          <input value={task} onChange={(e) => setTask(e.target.value)}
            placeholder="Add a new task"
            className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 rounded-lg transition">
            Add
          </button>
        </form>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        {tasks.length === 0 && (
          <p className="text-center text-gray-400 mt-6">No tasks yet. Add your first one!</p>
        )}

        <ul className="mt-4 space-y-2">
          {tasks.map((t, index) => (
            <li key={index} className="flex justify-between items-center bg-gray-50 border border-gray-200 p-3 rounded-lg">
              <span className="text-gray-700">{t}</span>
              <button onClick={() => deleteTask(index)} className="text-red-500 hover:text-red-700 font-medium">
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;