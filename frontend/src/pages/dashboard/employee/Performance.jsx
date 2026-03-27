import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import axios from "axios";
import {
  CalendarDays,
  Clock,
  Activity,
  Star,
  TrendingUp,
  Smile,
  AlertCircle,
  Zap
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const EmployeePerformance = () => {
  const [summary, setSummary] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  };

  useEffect(() => {
    loadPerformance();
  }, []);

  const loadPerformance = async () => {
    try {
      const res = await axios.get(`${API}/api/worklogs/my`, authHeader);
      setLogs(res.data.data);

      const totalHours = res.data.data.reduce((sum, l) => sum + l.hours, 0);
      const avgHours =
        res.data.data.length > 0
          ? (totalHours / res.data.data.length).toFixed(1)
          : 0;

      let consistency = "Low";
      if (avgHours >= 6 && avgHours <= 9) consistency = "Good";
      else if (avgHours > 9) consistency = "Overloaded";

      setSummary({
        totalDays: res.data.data.length,
        avgHours,
        consistency
      });
    } catch (err) {
      console.error("Failed to load performance data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-gray-600 text-center py-10">Loading performance...</p>
      </DashboardLayout>
    );
  }

  const progressPercent = Math.min((summary.avgHours / 12) * 100, 100);

  const tips = {
    Good: {
      text: "Your work hours are balanced, keeping productivity and well-being in harmony.",
      icon: <Smile className="text-green-600" size={24} />
    },
    Overloaded: {
      text: "You might be pushing too hard — remember to take breaks and avoid burnout.",
      icon: <AlertCircle className="text-red-600" size={24} />
    },
    Low: {
      text: "Try to stay more consistent to build momentum and improve outcomes.",
      icon: <Zap className="text-yellow-600" size={24} />
    }
  };

  const gradients = {
    Good: "from-green-500 to-green-600",
    Overloaded: "from-red-500 to-red-600",
    Low: "from-yellow-400 to-yellow-500"
  };

  return (
    <DashboardLayout>
      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
          <TrendingUp className="text-indigo-600" />
          My Performance
        </h1>
        <p className="text-slate-600 max-w-xl mt-2">
          A data-driven overview of your productivity and work habits based on your
          logged hours.
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14 max-w-6xl mx-auto">
        {/* Total Logged Days */}
        <PerformanceCard
          label="Logged Work Days"
          value={summary.totalDays}
          Icon={CalendarDays}
          gradient="from-indigo-600 to-indigo-700"
          barPercent={(summary.totalDays / 30) * 100} 
        />

        {/* Average Hours */}
        <PerformanceCard
          label="Avg. Hours / Day"
          value={summary.avgHours}
          Icon={Clock}
          gradient={gradients[summary.consistency]}
          barPercent={progressPercent}
        />

        {/* Consistency */}
        <PerformanceCard
          label="Workload Consistency"
          value={summary.consistency}
          Icon={Activity}
          gradient={gradients[summary.consistency]}
          status
        />
      </div>

      <section className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-4 text-slate-800">
          {tips[summary.consistency].icon}
          Performance Highlights
        </h2>
        <p className="text-gray-700 leading-relaxed">{tips[summary.consistency].text}</p>
      </section>
    </DashboardLayout>
  );
};

const PerformanceCard = ({ label, value, Icon, gradient, barPercent, status }) => {
  return (
    <div
      className={`rounded-2xl p-6 shadow-lg text-white bg-gradient-to-br ${gradient} relative overflow-hidden`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="uppercase text-sm opacity-90 tracking-wider">{label}</p>
          <p className="text-4xl font-extrabold mt-2">{value}</p>
        </div>

        <div className="bg-white/20 p-3 rounded-xl">
          <Icon size={30} />
        </div>
      </div>

      {!status && (
        <div className="mt-6 h-3 bg-white/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-700 ease-in-out"
            style={{ width: `${barPercent}%` }}
          />
        </div>
      )}

      {status && (
        <div
          className={`mt-6 inline-block px-4 py-1 rounded-full text-sm font-semibold tracking-wide ${
            gradient.includes("green")
              ? "bg-green-100 text-green-800"
              : gradient.includes("red")
              ? "bg-red-100 text-red-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {value}
        </div>
      )}
    </div>
  );
};

export default EmployeePerformance;
