import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth"; // login function
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!email.includes("@")) newErrors.email = "Enter a valid email";
    if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await signInWithEmailAndPassword(auth, email, password); // login with Firebase
      navigate("/dashboard");
    } catch (err) {
      setErrors({ firebase: "Incorrect email or password" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-blue-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-xl space-y-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Welcome back</h2>
          <p className="text-gray-500 text-sm mt-1">Login to see your tasks</p>
        </div>
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
        {errors.firebase && <p className="text-red-500 text-sm">{errors.firebase}</p>}
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold p-3 rounded-lg transition">
          Login
        </button>
        <p className="text-sm text-gray-600 text-center">
          Don't have an account? <Link to="/register" className="text-indigo-600 font-semibold">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;