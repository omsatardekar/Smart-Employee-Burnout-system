import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import axios from "axios";
import {
  BarChart3,
  Clock,
  Info,
  CheckCircle2,
  AlertCircle,
  BarChart as BarChartIcon
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const API = import.meta.env.VITE_API_URL;

const EmployeeDashboard = () => {
  const [burnout, setBurnout] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [burnoutRes, logsRes] = await Promise.all([
        axios.get(`${API}/api/burnout/me`, authHeader),
        axios.get(`${API}/api/worklogs/my`, authHeader)
      ]);

      setBurnout(burnoutRes.data.data);
      setLogs(logsRes.data.data.slice(-7)); // last 7 days
    } catch (err) {
      console.error("Failed to load dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  const averageHours =
    logs.length > 0
      ? (logs.reduce((sum, l) => sum + l.hours, 0) / logs.length).toFixed(1)
      : 0;

  const workloadNote = () => {
    if (!burnout) return "";
    if (burnout.riskLevel === "HIGH")
      return "Your workload is high. Consider discussing this with your manager.";
    if (burnout.riskLevel === "MEDIUM")
      return "You are approaching burnout. Try to maintain balance.";
    return "Your workload looks healthy. Keep it up!";
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-gray-500">Loading dashboard...</p>
      </DashboardLayout>
    );
  }

  // Colors & backgrounds matching HR dashboard subtle style
  const riskStyles = {
    HIGH: {
      text: "text-red-600",
      bg: "bg-red-50",
      icon: <AlertCircle className="w-10 h-10 text-red-600 opacity-30" />
    },
    MEDIUM: {
      text: "text-yellow-600",
      bg: "bg-yellow-50",
      icon: <AlertCircle className="w-10 h-10 text-yellow-600 opacity-30" />
    },
    LOW: {
      text: "text-green-600",
      bg: "bg-green-50",
      icon: <CheckCircle2 className="w-10 h-10 text-green-600 opacity-30" />
    },
    NONE: {
      text: "text-gray-600",
      bg: "bg-gray-50",
      icon: <Info className="w-10 h-10 text-gray-400 opacity-30" />
    }
  };

  const risk = burnout?.riskLevel || "NONE";

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-extrabold mb-4 text-slate-900">
        Employee Dashboard
      </h1>

      <p className="text-slate-600 max-w-xl mb-12">
        Get insights into your workload, recent performance, and burnout risk to
        maintain your well-being and productivity.
      </p>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {/* Burnout Score */}
        <div className="relative rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white p-8 shadow-lg hover:-translate-y-1 transition cursor-default">
          <BarChart3 className="absolute top-6 right-6 w-14 h-14 opacity-20" />
          <p className="uppercase tracking-wide opacity-90 text-sm font-semibold">
            Burnout Score
          </p>
          <p className="text-5xl font-extrabold mt-4">
            {burnout?.score ?? 0}%
          </p>
        </div>

        {/* Risk Level */}
        <div
          className={`relative rounded-2xl p-8 shadow-lg hover:-translate-y-1 transition cursor-default ${riskStyles[risk].bg} ${riskStyles[risk].text}`}
        >
          <div className="absolute top-6 right-6">{riskStyles[risk].icon}</div>
          <p className="uppercase tracking-wide opacity-90 text-sm font-semibold mb-1">
            Risk Level
          </p>
          <p className="text-4xl font-extrabold">{risk}</p>
        </div>

        {/* Average Hours */}
        <div className="relative rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 shadow-lg hover:-translate-y-1 transition cursor-default">
          <Clock className="absolute top-6 right-6 w-14 h-14 opacity-20" />
          <p className="uppercase tracking-wide opacity-90 text-sm font-semibold">
            Avg. Hours (Last 7 Days)
          </p>
          <p className="text-5xl font-extrabold mt-4">{averageHours}</p>
        </div>
      </div>

      {/* Workload Note */}
      <div
        className={`max-w-3xl mx-auto rounded-2xl p-6 mb-16 font-medium text-center text-lg ${riskStyles[risk].bg} ${riskStyles[risk].text}`}
        role="alert"
      >
        {workloadNote()}
      </div>

      {/* Work Hours Chart */}
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2 text-slate-900">
          <BarChartIcon className="w-6 h-6 text-indigo-600" />
          Work Hours – Last 7 Days
        </h2>

        {logs.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={logs} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="createdAt"
                tickFormatter={(dateStr) => {
                  const d = new Date(dateStr);
                  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
                }}
                tick={{ fill: "#475569", fontWeight: "600" }}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: "#475569", fontWeight: "600" }}
                domain={["dataMin - 1", "dataMax + 1"]}
              />
              <Tooltip
                labelFormatter={(dateStr) => {
                  const d = new Date(dateStr);
                  return d.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
                }}
                formatter={(value) => [`${value} hours`, "Hours"]}
              />
              <Bar dataKey="hours" fill="#4f46e5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center text-gray-500 py-12">No work logs available.</p>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EmployeeDashboard;
