import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import axios from "axios";
import {
  Activity,
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
  Loader2,
  Flame
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const BurnoutAnalytics = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  };

  useEffect(() => {
    loadBurnoutData();
  }, []);

  const loadBurnoutData = async () => {
    try {
      const res = await axios.get(`${API}/api/burnout/all`, authHeader);
      setRecords(res.data.data);
    } catch (err) {
      console.error("Failed to load burnout analytics", err);
    } finally {
      setLoading(false);
    }
  };

  const low = records.filter(r => r.riskLevel === "LOW").length;
  const medium = records.filter(r => r.riskLevel === "MEDIUM").length;
  const high = records.filter(r => r.riskLevel === "HIGH").length;

  return (
    <DashboardLayout>

      {/* ================= HEADER ================= */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-2">
          <Activity className="text-indigo-600" />
          Burnout Analytics
        </h1>
        <p className="text-slate-500 mt-1">
          Organization-wide burnout risk insights and alerts
        </p>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard
          label="Low Risk"
          value={low}
          icon={ShieldCheck}
          gradient="from-emerald-500 to-emerald-600"
        />
        <StatCard
          label="Medium Risk"
          value={medium}
          icon={AlertTriangle}
          gradient="from-amber-500 to-amber-600"
        />
        <StatCard
          label="High Risk"
          value={high}
          icon={ShieldAlert}
          gradient="from-red-500 to-red-600"
        />
      </div>

      {/* ================= HIGH RISK TABLE ================= */}
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">

        {/* TABLE HEADER */}
        <div className="px-6 py-4 border-b bg-slate-50">
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <Flame className="text-red-600" />
            High Risk Employees
          </h2>
          <p className="text-sm text-slate-500">
            Employees requiring immediate HR intervention
          </p>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-slate-600 uppercase tracking-wide">
              <tr>
                <th className="px-6 py-4 text-left">Employee</th>
                <th className="px-6 py-4 text-left">Department</th>
                <th className="px-6 py-4 text-left">Risk Level</th>
                <th className="px-6 py-4 text-left">Score</th>
              </tr>
            </thead>

            <tbody>
              {!loading &&
                records
                  .filter(r => r.riskLevel === "HIGH")
                  .map((r, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-slate-50 transition"
                    >
                      {/* EMPLOYEE */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold">
                            {r.employee?.name?.charAt(0) || "?"}
                          </div>
                          <span className="font-semibold text-slate-800">
                            {r.employee?.name || "—"}
                          </span>
                        </div>
                      </td>

                      {/* DEPARTMENT */}
                      <td className="px-6 py-4 text-slate-600">
                        {r.employee?.department || "—"}
                      </td>

                      {/* RISK */}
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                          <Flame size={14} />
                          HIGH
                        </span>
                      </td>

                      {/* SCORE */}
                      <td className="px-6 py-4 font-bold text-red-600">
                        {r.score}%
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>

        {/* EMPTY STATE */}
        {!loading && high === 0 && (
          <div className="text-center py-16 text-slate-500">
            <ShieldCheck size={48} className="mx-auto mb-4 opacity-30" />
            No high-risk employees detected 🎉
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="flex items-center justify-center py-16 text-slate-500 gap-2">
            <Loader2 className="animate-spin" />
            Loading burnout analytics…
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

/* ================= STAT CARD ================= */
const StatCard = ({ label, value, icon: Icon, gradient }) => (
  <div
    className={`rounded-2xl p-6 text-white shadow-lg bg-gradient-to-br ${gradient}`}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm opacity-90">{label}</p>
        <p className="text-4xl font-extrabold mt-1">{value}</p>
      </div>
      <div className="bg-white/20 p-3 rounded-xl">
        <Icon size={28} />
      </div>
    </div>
  </div>
);

export default BurnoutAnalytics;
