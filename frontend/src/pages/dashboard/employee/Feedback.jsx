import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import axios from "axios";
import { getUser } from "../../../utils/auth";
import {
  Smile,
  Frown,
  AlertCircle,
  ClipboardList,
  Loader2,
  XCircle,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";


const API = import.meta.env.VITE_API_URL;

const EmployeeFeedback = () => {
  const user = getUser();

  const [stressLevel, setStressLevel] = useState(5);
  const [workloadLevel, setWorkloadLevel] = useState(5);
  const [jobSatisfaction, setJobSatisfaction] = useState(5);
  const [comments, setComments] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingFeedbacks, setLoadingFeedbacks] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const loadFeedbacks = async () => {
    setLoadingFeedbacks(true);
    try {
      const res = await axios.get(`${API}/api/feedback/my`, authHeader);
      setFeedbacks(res.data.data || []);
    } catch (err) {
      console.error("Failed to load feedback");
    } finally {
      setLoadingFeedbacks(false);
    }
  };

  const submitFeedback = async () => {
    if (!stressLevel || !workloadLevel || !jobSatisfaction) {
      setError("Please fill all required fields.");
      return;
    }
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await axios.post(
        `${API}/api/feedback`,
        { stressLevel, workloadLevel, jobSatisfaction, comments },
        authHeader
      );

      setComments("");
      setSuccess("Today's feedback saved successfully.");
      loadFeedbacks();

      setTimeout(() => setSuccess(""), 3500);
    } catch (err) {
      console.error("Failed to submit feedback");
      setError("Failed to submit feedback. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getSliderColor = (value) => {
    if (value <= 3) return "from-green-400 to-green-600";
    if (value <= 7) return "from-yellow-400 to-yellow-600";
    return "from-red-400 to-red-600";
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold mb-4 flex items-center gap-3 text-slate-900 select-none">
          <ClipboardList className="text-indigo-600" size={32} />
          {user.role === "MANAGER" ? "My Feedback (Visible to HR)" : "My Daily Feedback"}
        </h1>

        <p className="text-gray-600 mb-8 max-w-xl leading-relaxed">
          {user.role === "MANAGER"
            ? "Share how you are feeling. This feedback is visible only to you and HR."
            : "Share how stressed you feel, your workload, and job satisfaction."}
        </p>

        {user.role === "MANAGER" && (
          <p className="text-blue-600 text-sm mb-12 flex items-center gap-2 font-medium select-none">
            <AlertCircle size={20} />
            🔒 This feedback is confidential and visible only to HR.
          </p>
        )}

        <section className="bg-white rounded-3xl shadow-2xl p-10 max-w-4xl mx-auto mb-16 border border-gray-100">
          <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3 text-slate-800 select-none">
            <MessageSquare size={26} className="text-indigo-600" />
            Submit Today's Feedback
          </h2>

          {error && <Alert type="error" message={error} onClose={() => setError("")} />}
          {success && <Alert type="success" message={success} onClose={() => setSuccess("")} />}

          <SliderInput
            label="Stress Level (1 = Low, 10 = High)"
            value={stressLevel}
            onChange={setStressLevel}
            icon={<Frown size={22} className="text-red-600" />}
            color={getSliderColor(stressLevel)}
          />

          <SliderInput
            label="Workload Level (1 = Light, 10 = Heavy)"
            value={workloadLevel}
            onChange={setWorkloadLevel}
            icon={<ThermometerIcon />}
            color={getSliderColor(workloadLevel)}
          />

          <SliderInput
            label="Job Satisfaction (1 = Very Low, 10 = Very High)"
            value={jobSatisfaction}
            onChange={setJobSatisfaction}
            icon={<Smile size={22} className="text-green-600" />}
            color={getSliderColor(11 - jobSatisfaction)} 
          />

          <div className="mb-8">
            <label className="block text-gray-800 font-medium mb-3 select-none">
              Comments (optional)
            </label>
            <textarea
              rows="5"
              placeholder="Any concerns, blockers, or notes..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-5 py-4 text-gray-700 resize-none
                shadow-sm
                focus:outline-none focus:ring-4 focus:ring-indigo-300 transition"
            />
          </div>

          <div className="flex justify-end">
            <button
              onClick={submitFeedback}
              disabled={loading}
              className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 disabled:opacity-60 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-semibold text-lg shadow-lg transition-all"
              aria-label="Save Feedback"
            >
              {loading ? (
                <span className="flex items-center gap-3 animate-pulse">
                  <Loader2 size={20} className="animate-spin" />
                  Saving...
                </span>
              ) : (
                "Save Feedback"
              )}
              <span className="ripple absolute rounded-full bg-white opacity-20 w-20 h-20 top-1/2 left-1/2 pointer-events-none transform -translate-x-1/2 -translate-y-1/2 scale-0 transition-transform duration-500"></span>
            </button>
          </div>
        </section>

        <section className="bg-white max-w-6xl mx-auto rounded-3xl shadow-2xl border border-gray-100 overflow-x-auto">
          <h2 className="text-2xl font-semibold p-6 border-b border-gray-200 flex items-center gap-3 text-slate-800 select-none">
            <ClipboardList size={26} className="text-indigo-600" />
            Feedback History
          </h2>

          {loadingFeedbacks ? (
            <p className="text-center text-gray-600 py-16 flex items-center justify-center gap-3 text-lg">
              <Loader2 className="animate-spin" size={24} />
              Loading feedback...
            </p>
          ) : feedbacks.length === 0 ? (
            <p className="text-center text-gray-500 py-20 text-xl font-light italic">
              No feedback submitted yet
            </p>
          ) : (
            <table className="min-w-full text-left text-base divide-y divide-gray-100">
              <thead className="bg-indigo-50 text-indigo-900 uppercase tracking-wide font-semibold select-none">
                <tr>
                  <th className="p-5">Date</th>
                  <th className="p-5">Stress</th>
                  <th className="p-5">Workload</th>
                  <th className="p-5">Satisfaction</th>
                  <th className="p-5 max-w-xl">Comments</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {feedbacks.map((fb) => (
                  <tr
                    key={fb._id}
                    className="hover:bg-indigo-50 transition-colors cursor-default select-text"
                  >
                    <td className="p-5 text-indigo-900 font-medium">
                      {new Date(fb.date || fb.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-5 font-semibold text-red-600">{fb.stressLevel}</td>
                    <td className="p-5 font-semibold text-yellow-600">{fb.workloadLevel}</td>
                    <td className="p-5 font-semibold text-green-600">{fb.jobSatisfaction}</td>
                    <td className="p-5 max-w-xl whitespace-normal">{fb.comments || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
};

const SliderInput = ({ label, value, onChange, icon, color }) => (
  <div className="mb-10 select-none">
    <label className="flex items-center gap-3 font-semibold text-gray-700 mb-3 cursor-pointer">
      {icon}
      <span className="flex-grow">{label}</span>
      <span
        className={`ml-4 font-bold text-lg ${
          color.includes("green") ? "text-green-600" : color.includes("yellow") ? "text-yellow-600" : "text-red-600"
        }`}
      >
        {value}
      </span>
    </label>
    <input
      type="range"
      min="1"
      max="10"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-4 rounded-full cursor-pointer appearance-none
        bg-gradient-to-r
        focus:outline-none
        focus:ring-4
        focus:ring-indigo-300
        transition"
      style={{
        backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
        "--tw-gradient-stops": `var(--tw-gradient-from), var(--tw-gradient-to)`,
      }}
    />
    <style>{`
      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 24px;
        height: 24px;
        background: white;
        border: 3px solid currentColor;
        border-radius: 50%;
        cursor: pointer;
        transition: background-color 0.3s ease;
        margin-top: -10px;
        box-shadow: 0 0 6px rgba(0,0,0,0.1);
      }
      input[type='range']::-webkit-slider-thumb:hover {
        background-color: #f3f4f6;
      }
      input[type='range']::-moz-range-thumb {
        width: 24px;
        height: 24px;
        background: white;
        border: 3px solid currentColor;
        border-radius: 50%;
        cursor: pointer;
        transition: background-color 0.3s ease;
        box-shadow: 0 0 6px rgba(0,0,0,0.1);
      }
      input[type='range']::-moz-range-thumb:hover {
        background-color: #f3f4f6;
      }
    `}</style>
  </div>
);

const ThermometerIcon = () => (
  <svg
    className="w-6 h-6 text-yellow-600"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4 4 0 105 0z" />
  </svg>
);

const Alert = ({ type, message, onClose }) => {
  const colors = {
    error: "bg-red-100 border-red-400 text-red-700",
    success: "bg-green-100 border-green-400 text-green-700",
  };
  const Icons = {
    error: XCircle,
    success: CheckCircle2,
  };
  const Icon = Icons[type];

  return (
    <div
      className={`${colors[type]} border px-5 py-4 rounded-lg mb-8 flex items-center gap-3 select-none shadow-md`}
      role="alert"
    >
      <Icon className="w-6 h-6" />
      <span className="flex-grow text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        aria-label="Close alert"
        className="font-bold text-xl leading-none hover:text-gray-600 transition"
      >
        &times;
      </button>
    </div>
  );
};

export default EmployeeFeedback;
