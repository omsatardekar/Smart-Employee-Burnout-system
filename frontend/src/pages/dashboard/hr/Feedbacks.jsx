import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import axios from "axios";
import {
  MessageSquare,
  Smile,
  Briefcase,
  HeartPulse,
  Loader2,
  Filter
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const Feedbacks = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState("ALL"); // ALL | EMPLOYEE | MANAGER

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const loadFeedbacks = async () => {
    try {
      const res = await axios.get(`${API}/api/feedback/all`, authHeader);
      setFeedbacks(res.data.data || []);
    } catch (err) {
      console.error("Failed to load feedbacks", err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= FILTERED DATA ================= */
  const filteredFeedbacks = feedbacks.filter(f => {
    if (roleFilter === "ALL") return true;
    return f.employee?.role === roleFilter;
  });

  return (
    <DashboardLayout>
      {/* ================= HEADER ================= */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-2">
            <MessageSquare className="text-indigo-600" />
            Employee Feedbacks
          </h1>
          <p className="text-slate-500 mt-1">
            Daily sentiment, workload, and satisfaction insights
          </p>
        </div>

        {/* ================= FILTER ================= */}
        <div className="flex items-center gap-2">
          <Filter className="text-slate-500" size={18} />
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">All</option>
            <option value="EMPLOYEE">Employees</option>
            <option value="MANAGER">Managers</option>
          </select>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
        <div className="px-6 py-4 border-b bg-slate-50">
          <h2 className="text-lg font-semibold text-slate-800">
            Feedback Records
          </h2>
          <p className="text-sm text-slate-500">
            {roleFilter === "ALL"
              ? "All feedback entries"
              : roleFilter === "EMPLOYEE"
              ? "Employee feedback only"
              : "Manager feedback only"}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-slate-600 uppercase tracking-wide">
              <tr>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Role</th>
                <th className="px-6 py-4 text-left">Manager</th>
                <th className="px-6 py-4 text-left">Stress</th>
                <th className="px-6 py-4 text-left">Workload</th>
                <th className="px-6 py-4 text-left">Satisfaction</th>
                <th className="px-6 py-4 text-left">Comments</th>
                <th className="px-6 py-4 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              {!loading &&
                filteredFeedbacks.map(f => (
                  <tr
                    key={f._id}
                    className="border-t hover:bg-slate-50 transition"
                  >
                    {/* NAME */}
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {f.employee?.name}
                    </td>

                    {/* ROLE */}
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          f.employee?.role === "MANAGER"
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {f.employee?.role}
                      </span>
                    </td>

                    {/* MANAGER */}
                    <td className="px-6 py-4 text-slate-600">
                      {f.employee?.managerId?.name || "—"}
                    </td>

                    {/* STRESS */}
                    <td className="px-6 py-4">
                      <LevelBadge value={f.stressLevel} icon={HeartPulse} />
                    </td>

                    {/* WORKLOAD */}
                    <td className="px-6 py-4">
                      <LevelBadge value={f.workloadLevel} icon={Briefcase} />
                    </td>

                    {/* SATISFACTION */}
                    <td className="px-6 py-4">
                      <LevelBadge value={f.jobSatisfaction} icon={Smile} />
                    </td>

                    {/* COMMENTS */}
                    <td className="px-6 py-4 text-slate-600 max-w-xs truncate">
                      {f.comments || "—"}
                    </td>

                    {/* DATE */}
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(f.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* EMPTY */}
        {!loading && filteredFeedbacks.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            <MessageSquare size={48} className="mx-auto mb-4 opacity-30" />
            No feedbacks found for selected filter
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="flex items-center justify-center py-16 text-slate-500 gap-2">
            <Loader2 className="animate-spin" />
            Loading feedbacks…
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

/* ================= LEVEL BADGE ================= */
const LevelBadge = ({ value, icon: Icon }) => {
  const color =
    value <= 3
      ? "bg-red-100 text-red-700"
      : value <= 6
      ? "bg-amber-100 text-amber-700"
      : "bg-emerald-100 text-emerald-700";

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${color}`}
    >
      <Icon size={14} />
      {value}/10
    </span>
  );
};

export default Feedbacks;
