import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import axios from "axios";
import { getUser } from "../../../utils/auth";
import {
  Thermometer,
  AlertCircle,
  Clock,
  RefreshCw,
  ShieldCheck,
  Info,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const EmployeeBurnout = () => {
  const user = getUser();

  const [burnout, setBurnout] = useState(null);
  const [loading, setLoading] = useState(true);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  };

  useEffect(() => {
    loadBurnout();
  }, []);

  const loadBurnout = async () => {
    try {
      const res = await axios.get(`${API}/api/burnout/me`, authHeader);
      setBurnout(res.data.data);
    } catch (err) {
      console.error("Failed to load burnout data");
    } finally {
      setLoading(false);
    }
  };

  const riskColors = {
    HIGH: "bg-red-600",
    MEDIUM: "bg-yellow-400",
    LOW: "bg-green-500",
  };

  const riskTextColors = {
    HIGH: "text-red-700",
    MEDIUM: "text-yellow-600",
    LOW: "text-green-700",
  };

  const getRiskColor = () => {
    if (!burnout) return "";
    return riskColors[burnout.riskLevel] || "bg-gray-300";
  };

  const getRiskTextColor = () => {
    if (!burnout) return "";
    return riskTextColors[burnout.riskLevel] || "text-gray-600";
  };

  const getMessage = () => {
    if (!burnout) return "";
    if (burnout.riskLevel === "HIGH")
      return user.role === "MANAGER"
        ? "Your workload is high. Please consider reaching out to HR."
        : "Your workload is high. Please consider discussing this with your manager.";
    if (burnout.riskLevel === "MEDIUM")
      return "You are showing early signs of burnout. Monitor your workload.";
    return "Your workload is healthy. Keep up the good balance!";
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-gray-600 text-center py-12 text-lg">Loading burnout status...</p>
      </DashboardLayout>
    );
  }

  if (!burnout) {
    return (
      <DashboardLayout>
        <p className="text-gray-600 text-center py-12 text-lg">
          Burnout data not available yet.
        </p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* TITLE */}
      <h1 className="text-3xl font-extrabold mb-3 text-slate-900 flex items-center gap-2">
        <Thermometer className="text-indigo-600" size={28} />
        {user.role === "MANAGER"
          ? "My Burnout Status (Visible to HR)"
          : "My Burnout Status"}
      </h1>

      <p className="text-gray-600 mb-8 max-w-xl">
        {user.role === "MANAGER"
          ? "This burnout score is confidential and visible only to you and HR."
          : "This score is calculated based on your work logs and feedback."}
      </p>

      {/* PRIVACY NOTE FOR MANAGER */}
      {user.role === "MANAGER" && (
        <p className="text-blue-600 text-sm mb-10 flex items-center gap-2">
          <ShieldCheck size={18} />
          🔒 Your burnout data is confidential and reviewed only by HR.
        </p>
      )}

      {/* SCORE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-5xl mx-auto">
        {/* Burnout Score */}
        <Card>
          <CardHeader label="Burnout Score" icon={<Thermometer size={26} className="text-indigo-600" />} />
          <p className="text-5xl font-extrabold text-indigo-700">{burnout.score}%</p>
        </Card>

        {/* Risk Level */}
        <Card>
          <CardHeader label="Risk Level" icon={<AlertCircle size={26} className={`text-${getRiskTextColor()}`} />} />
          <p className={`text-3xl font-bold ${getRiskTextColor()} tracking-wide`}>
            {burnout.riskLevel}
          </p>
          <div
            className={`mt-3 h-2 w-24 rounded-full ${getRiskColor()} mx-auto`}
            title={`${burnout.riskLevel} Risk`}
          ></div>
        </Card>

        {/* Last Updated */}
        <Card>
          <CardHeader label="Last Updated" icon={<RefreshCw size={26} className="text-slate-500" />} />
          <p className="text-lg font-medium text-slate-700">
            {new Date(burnout.updatedAt).toLocaleDateString()}
          </p>
        </Card>
      </div>

      {/* BURNOUT PROGRESS BAR */}
      <div className="bg-white p-6 rounded-xl shadow-lg max-w-3xl mx-auto mb-12">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-slate-800">
          <Thermometer size={22} className="text-indigo-600" />
          Burnout Indicator
        </h2>

        <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
          <div
            className={`${getRiskColor()} h-6 rounded-full transition-all duration-700 ease-in-out`}
            style={{ width: `${burnout.score}%` }}
          />
        </div>

        <p className="mt-4 text-gray-700 text-center text-lg">{getMessage()}</p>
      </div>

      {/* CONTRIBUTING FACTORS */}
      <div className="bg-white p-6 rounded-xl shadow-lg max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-slate-800">
          <Info size={22} className="text-indigo-600" />
          Contributing Factors
        </h2>

        <ul className="list-disc list-inside text-gray-700 space-y-2 text-lg">
          <li>Average working hours per day</li>
          <li>Consistency of workload</li>
          <li>Self-reported stress and feedback</li>
        </ul>
      </div>
    </DashboardLayout>
  );
};

const Card = ({ children }) => (
  <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
    {children}
  </div>
);

const CardHeader = ({ label, icon }) => (
  <div className="flex items-center gap-3 mb-4">
    {icon}
    <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">{label}</p>
  </div>
);

export default EmployeeBurnout;
