import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth"; // account banano function
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";

function Register() {
  const [email, setEmail] = useState("");                   // email input value
  const [password, setPassword] = useState("");             // password input value
  const [showPassword, setShowPassword] = useState(false);  // password dekhabo kina
  const [errors, setErrors] = useState({});                 // all errors
  const [loading, setLoading] = useState(false);            // register hocche kina
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    const cleanEmail = email.trim().toLowerCase();          // space bad, choto hater akhor
    if (!cleanEmail.includes("@")) {
      newErrors.email = "Enter a valid email";
    } else if (!cleanEmail.endsWith("@gmail.com")) {        // custom email rule
      newErrors.email = "Only @gmail.com email is allowed";
    }
    if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);                                       // button e "Creating account..." dekhabe
    try {
      await createUserWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);                                   // browser console e puro error dekhabe
      if (err.code === "auth/email-already-in-use") {
        setErrors({ firebase: "This email is already registered" });
      } else if (err.code === "auth/weak-password") {
        setErrors({ firebase: "Password is too weak" });
      } else {
        setErrors({ firebase: "Error: " + err.code });      // error code screen e dekhabe
      }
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
            <h1 className="text-3xl font-bold leading-tight mb-3">Join Student Profile Portal</h1>
            <p className="text-indigo-100 text-sm mb-8">
              Create your student account in a few seconds.
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</span>
                Sign up with your Gmail address
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</span>
                Your tasks are private to you
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</span>
                Access them from anywhere
              </li>
            </ul>
          </div>
          <p className="text-xs text-indigo-200">© 2026 Student Profile Portal</p>
        </div>

        {/* Dan pashe: register form */}
        <div className="p-8 md:p-12 flex items-center">
          <form onSubmit={handleSubmit} className="w-full space-y-5">
            <div>
              {/* choto screen e shudhu ei logo dekhabe */}
              <div className="md:hidden w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-2xl mb-4">
                🎓
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Create account</h2>
              <p className="text-gray-500 text-sm mt-1">Sign up to manage your tasks</p>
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
                <input type={showPassword ? "text" : "password"} placeholder="At least 6 characters" value={password}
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
              {loading ? "Creating account..." : "Create account"}
            </button>

            <p className="text-sm text-gray-600 text-center">
              Already have an account? <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;