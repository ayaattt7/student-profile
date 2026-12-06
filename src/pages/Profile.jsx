import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore"; // ekta document porar ar lekhar function
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";

function Profile() {
  const [user, setUser] = useState(null);                 // logged in user
  const [fullName, setFullName] = useState("");           // naam input
  const [studentId, setStudentId] = useState("");         // student ID input
  const [department, setDepartment] = useState("");       // department select
  const [semester, setSemester] = useState("");           // semester select
  const [errors, setErrors] = useState({});               // all errors
  const [message, setMessage] = useState("");             // "Profile saved" message
  const [saving, setSaving] = useState(false);            // save hocche kina
  const navigate = useNavigate();

  // 1) user login ache kina check kora
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate("/login");
      }
    });
    return () => unsubscribe();
  }, []);

  // 2) user pawar por tar profile Firestore theke ana
  useEffect(() => {
    if (!user) return;
    const loadProfile = async () => {
      const snap = await getDoc(doc(db, "profiles", user.uid)); // profiles/uid document
      if (snap.exists()) {                                      // age save kora thakle
        const data = snap.data();
        setFullName(data.fullName || "");                       // input e boshano
        setStudentId(data.studentId || "");
        setDepartment(data.department || "");
        setSemester(data.semester || "");
      }
    };
    loadProfile();
  }, [user]);

  const validate = () => {
    const newErrors = {};
    if (fullName.trim().length < 3) newErrors.fullName = "Enter your full name";
    if (studentId.trim() === "") newErrors.studentId = "Student ID is required";
    if (department === "") newErrors.department = "Select your department";
    if (semester === "") newErrors.semester = "Select your semester";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!validate()) return;
    setSaving(true);
    try {
      await setDoc(doc(db, "profiles", user.uid), {  // profiles/uid e save, age thakle replace
        fullName: fullName.trim(),
        studentId: studentId.trim(),
        department,
        semester,
        email: user.email,
      });
      setMessage("Profile saved successfully");
    } catch (err) {
      setErrors({ firebase: "Could not save profile" });
    }
    setSaving(false);
  };

  const inputClass =
    "w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4 py-8">
      <div className="max-w-2xl mx-auto">

        {/* upore header: logo, naam, back button */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl">
              🎓
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">My Profile</h1>
              <p className="text-indigo-200 text-sm">{user?.email}</p>
            </div>
          </div>
          <button onClick={() => navigate("/dashboard")}
            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm transition">
            Back to Tasks
          </button>
        </div>

        {/* majhkhane white card */}
        <form onSubmit={handleSave} className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 space-y-5">
          <h2 className="text-2xl font-bold text-gray-900">Student Information</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name" className={inputClass} />
            {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Student ID</label>
            <input value={studentId} onChange={(e) => setStudentId(e.target.value)}
              placeholder="Your student ID" className={inputClass} />
            {errors.studentId && <p className="text-red-500 text-sm mt-1">{errors.studentId}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Department</label>
              <select value={department} onChange={(e) => setDepartment(e.target.value)} className={inputClass}>
                <option value="">Select department</option>
                <option value="CSE">CSE</option>
                <option value="EEE">EEE</option>
                <option value="BBA">BBA</option>
                <option value="Other">Other</option>
              </select>
              {errors.department && <p className="text-red-500 text-sm mt-1">{errors.department}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Semester</label>
              <select value={semester} onChange={(e) => setSemester(e.target.value)} className={inputClass}>
                <option value="">Select semester</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={String(n)}>Semester {n}</option>
                ))}
              </select>
              {errors.semester && <p className="text-red-500 text-sm mt-1">{errors.semester}</p>}
            </div>
          </div>

          {errors.firebase && (
            <p className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">{errors.firebase}</p>
          )}
          {message && (
            <p className="bg-green-50 border border-green-200 text-green-700 text-sm p-3 rounded-lg">{message}</p>
          )}

          <button disabled={saving}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold p-3 rounded-lg transition">
            {saving ? "Saving..." : "Save profile"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
