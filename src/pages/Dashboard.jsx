import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, addDoc, deleteDoc, doc, query, where, onSnapshot } from "firebase/firestore"; // Firestore er function gulo
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";

function Dashboard() {
  const [user, setUser] = useState(null);   // logged in user
  const [task, setTask] = useState("");     // input value
  const [tasks, setTasks] = useState([]);   // Firestore theke ana task list
  const [error, setError] = useState("");   // error message
  const navigate = useNavigate();

  // 1) user login ache kina check kora
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);               // login thakle user rakho
      } else {
        navigate("/login");                 // na thakle login page e pathao
      }
    });
    return () => unsubscribe();             // page chhartle listener bondho
  }, []);

  // 2) user pawar por tar task gulo Firestore theke ana
  useEffect(() => {
    if (!user) return;                      // user na thakle kichu korbe na
    const q = query(collection(db, "tasks"), where("uid", "==", user.uid)); // shudhu ei user er task
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {                       // data bodlale auto update hoy
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })); // document ke object banano
        list.sort((a, b) => a.createdAt - b.createdAt); // purono task age
        setTasks(list);
      },
      () => setError("Could not load tasks") // load e somossa hole
    );
    return () => unsubscribe();             // page chhartle listener bondho
  }, [user]);

  const addTask = async (e) => {
    e.preventDefault();
    if (task.trim() === "") {               // empty task validation
      setError("Task cannot be empty");
      return;
    }
    try {
      await addDoc(collection(db, "tasks"), { // Firestore e notun document
        text: task.trim(),                  // task er text
        uid: user.uid,                      // kon user er task
        createdAt: Date.now(),              // kokhon banano hoyeche
      });
      setTask("");                          // input khali kora
      setError("");
    } catch (err) {
      setError("Could not save task");
    }
  };

  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));  // oi id er document Firestore theke muche dao
  };

  const handleLogout = async () => {
    await signOut(auth);                    // logout from Firebase
    navigate("/login");
  };

  return (
    // dark gradient background, Login page er moto
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4 py-8">
      <div className="max-w-2xl mx-auto">

        {/* upore header: logo, naam, Profile ar Logout button */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl">
              🎓
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">Student Profile Portal</h1>
              <p className="text-indigo-200 text-sm">{user?.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate("/profile")}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm transition">
              Profile
            </button>
            <button onClick={handleLogout}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm transition">
              Logout
            </button>
          </div>
        </div>

        {/* majhkhane white card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold text-gray-900">My Tasks</h2>
            <span className="bg-indigo-100 text-indigo-700 text-sm font-semibold px-3 py-1 rounded-full">
              {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
            </span>
          </div>

          <form onSubmit={addTask} className="flex gap-2">
            <input value={task} onChange={(e) => setTask(e.target.value)}
              placeholder="Add a new task"
              className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 rounded-lg transition">
              Add
            </button>
          </form>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          {tasks.length === 0 && (
            <p className="text-center text-gray-400 mt-8 mb-2">No tasks yet. Add your first one!</p>
          )}

          <ul className="mt-5 space-y-2">
            {tasks.map((t) => (
              <li key={t.id} className="flex justify-between items-center bg-gray-50 border border-gray-200 p-3 rounded-lg">
                <span className="text-gray-800">{t.text}</span>
                <button onClick={() => deleteTask(t.id)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium">
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
