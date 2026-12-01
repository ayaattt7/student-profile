import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";

function Register() {
  const [email, setEmail] = useState("");       // email input value
  const [password, setPassword] = useState(""); // password input value
  const [errors, setErrors] = useState({});     // all errors
  const navigate = useNavigate();               // used to change page

  const validate = () => {
    const newErrors = {};                       // empty error object
    if (!email.includes("@")) newErrors.email = "Enter a valid email";
    if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);                       // save errors in state
    return Object.keys(newErrors).length === 0; // true if no errors
  };

  const handleSubmit = async (e) => {
    e.preventDefault();                         // stop page reload
    if (!validate()) return;                    // stop if validation fails
    try {
      await createUserWithEmailAndPassword(auth, email, password); // create account
      navigate("/dashboard");                   // go to dashboard
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setErrors({ firebase: "This email is already registered" });
      } else {
        setErrors({ firebase: "Something went wrong. Try again" });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-blue-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-xl space-y-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Create account</h2>
          <p className="text-gray-500 text-sm mt-1">Sign up to manage your tasks</p>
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
          Register
        </button>
        <p className="text-sm text-gray-600 text-center">
          Already have an account? <Link to="/login" className="text-indigo-600 font-semibold">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;