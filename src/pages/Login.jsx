import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth"; // login function
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";

function Login() {
  const [email, setEmail] = useState("");                   // email input value
  const [password, setPassword] = useState("");             // password input value
  const [showPassword, setShowPassword] = useState(false);  // password dekhabo kina
  const [errors, setErrors] = useState({});                 // all errors
  const [loading, setLoading] = useState(false);            // login hocche kina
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
    setLoading(true);                                       // button e "Signing in..." dekhabe
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      setErrors({ firebase: "Incorrect email or password" });
    }
    setLoading(false);                                      // shesh hole abar normal
  };

  return (
    // puro page er dark gradient background, card majhkhane
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4 py-8">
      {/* boro card: bam e gradient, dan e form */}
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Bam pashe: branding panel, choto screen e hidden */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white p-10">
          <div>
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-4xl mb-8">
              🎓
            </div>
            <h1 className="text-3xl font-bold leading-tight mb-3">Student Profile Portal</h1>
            <p className="text-indigo-100 text-sm mb-8">
              Sign in to access your personal student dashboard.
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</span>
                Manage your daily tasks
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</span>
                Secure Firebase login
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</span>
                Your data saved in the cloud
              </li>
            </ul>
          </div>
          <p className="text-xs text-indigo-200">© 2026 Student Profile Portal</p>
        </div>

        {/* Dan pashe: login form */}
        <div className="p-8 md:p-12 flex items-center">
          <form onSubmit={handleSubmit} className="w-full space-y-5">
            <div>
              {/* choto screen e shudhu ei logo dekhabe */}
              <div className="md:hidden w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-2xl mb-4">
                🎓
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Welcome back</h2>
              <p className="text-gray-500 text-sm mt-1">Sign in to your student account</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input type="email" placeholder="you@gmail.com" value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 p-3 pr-16 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-indigo-600 font-medium">
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            {errors.firebase && (
              <p className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">{errors.firebase}</p>
            )}

            <button disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold p-3 rounded-lg transition">
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <p className="text-sm text-gray-600 text-center">
              New student? <Link to="/register" className="text-indigo-600 font-semibold hover:underline">Create an account</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;