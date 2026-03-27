import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import { getUsers } from "../../api/hr.api";
import axios from "axios";
import {
  Users,
  UserCog,
  BarChart3,
  CheckCircle2,
  Info
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const HRDashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalManagers: 0,
    avgPerformance: 0
  });

  const [loading, setLoading] = useState(true);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  };

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const usersRes = await getUsers();
        const analyticsRes = await axios.get(
          `${API}/api/analytics/org-summary`,
          authHeader
        );

        const users = usersRes.data.data;

        setStats({
          totalEmployees: users.filter(u => u.role === "EMPLOYEE").length,
          totalManagers: users.filter(u => u.role === "MANAGER").length,
          avgPerformance: analyticsRes.data.data.avgPerformance.toFixed(1)
        });
      } catch (err) {
        console.error("HR dashboard load failed", err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-gray-500">Loading organization overview…</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      {/* ================= KPI CARDS ================= */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">

        {/* TOTAL EMPLOYEES */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white p-8 shadow-lg hover:-translate-y-1 transition">
          <Users className="absolute top-6 right-6 w-14 h-14 opacity-20" />
          <p className="text-sm uppercase tracking-wide opacity-90">
            Total Employees
          </p>
          <p className="text-5xl font-extrabold mt-4">
            {stats.totalEmployees}
          </p>
        </div>

        {/* TOTAL MANAGERS */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 text-white p-8 shadow-lg hover:-translate-y-1 transition">
          <UserCog className="absolute top-6 right-6 w-14 h-14 opacity-20" />
          <p className="text-sm uppercase tracking-wide opacity-90">
            Total Managers
          </p>
          <p className="text-5xl font-extrabold mt-4">
            {stats.totalManagers}
          </p>
        </div>

        {/* AVG PERFORMANCE */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 shadow-lg hover:-translate-y-1 transition">
          <BarChart3 className="absolute top-6 right-6 w-14 h-14 opacity-20" />
          <p className="text-sm uppercase tracking-wide opacity-90">
            Avg Performance
          </p>
          <p className="text-5xl font-extrabold mt-4">
            {stats.avgPerformance}%
          </p>
        </div>
      </div>

      {/* ================= CONTENT GRID ================= */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* HR RESPONSIBILITIES */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Users className="text-indigo-600" />
            HR Responsibilities
          </h2>

          <ul className="space-y-4 text-slate-600">
            {[
              "Monitor organization-wide workload trends",
              "Identify burnout risks across teams",
              "Assign employees to appropriate managers",
              "Review performance & feedback summaries",
              "Enable timely managerial intervention"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="text-emerald-500 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* SYSTEM OVERVIEW */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white p-10 shadow-xl">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>

          <span className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/10 text-sm font-semibold">
            <Info size={16} />
            System Overview
          </span>

          <h3 className="text-2xl font-extrabold mb-4">
            How Smart Workforce Helps HR
          </h3>

          <p className="text-slate-300 leading-relaxed mb-6">
            Smart Workforce provides HR teams with a centralized,
            data-driven view of employee workload, performance,
            and burnout indicators — eliminating guesswork.
          </p>

          <ul className="space-y-4 text-slate-200">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="text-emerald-400" />
              Real-time organization insights
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="text-emerald-400" />
              Authenticated employee activity data
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="text-emerald-400" />
              Secure role-based access
            </li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HRDashboard;
