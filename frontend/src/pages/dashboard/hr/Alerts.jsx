import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import axios from "axios";
import {
  Bell,
  AlertTriangle,
  ShieldAlert,
  CheckCircle,
  Clock,
  Loader2
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ackLoading, setAckLoading] = useState(null); // alertId being updated

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      const res = await axios.get(`${API}/api/alerts/all`, authHeader);
      setAlerts(res.data.data || []);
    } catch (err) {
      console.error("Failed to load alerts", err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= ACKNOWLEDGE ================= */
  const acknowledgeAlert = async (id) => {
    try {
      setAckLoading(id);

      await axios.patch(
        `${API}/api/alerts/${id}/acknowledge`,
        {},
        authHeader
      );

      // Update UI instantly
      setAlerts(prev =>
        prev.map(alert =>
          alert._id === id
            ? { ...alert, acknowledged: true }
            : alert
        )
      );
    } catch (err) {
      console.error("Failed to acknowledge alert", err);
      alert("Failed to acknowledge alert");
    } finally {
      setAckLoading(null);
    }
  };

  const highRiskCount = alerts.filter(a => a.riskLevel === "HIGH").length;
  const pendingCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <DashboardLayout>
      {/* ================= HEADER ================= */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-2">
          <Bell className="text-indigo-600" />
          Alerts & Accountability
        </h1>
        <p className="text-slate-500 mt-1">
          Organization-wide risk alerts and HR follow-ups
        </p>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard
          label="Total Alerts"
          value={alerts.length}
          icon={AlertTriangle}
          gradient="from-slate-600 to-slate-800"
        />
        <StatCard
          label="High Risk Alerts"
          value={highRiskCount}
          icon={ShieldAlert}
          gradient="from-red-500 to-red-600"
        />
        <StatCard
          label="Pending Acknowledgement"
          value={pendingCount}
          icon={Clock}
          gradient="from-amber-500 to-amber-600"
        />
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
        <div className="px-6 py-4 border-b bg-slate-50">
          <h2 className="text-lg font-semibold text-slate-800">Alert Details</h2>
          <p className="text-sm text-slate-500">
            Employees requiring attention based on risk indicators
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-slate-600 uppercase tracking-wide">
              <tr>
                <th className="px-6 py-4 text-left">Employee</th>
                <th className="px-6 py-4 text-left">Department</th>
                <th className="px-6 py-4 text-left">Manager</th>
                <th className="px-6 py-4 text-left">Reason</th>
                <th className="px-6 py-4 text-left">Risk</th>
                <th className="px-6 py-4 text-left">Score</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Action</th>
                <th className="px-6 py-4 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              {!loading &&
                alerts.map(alert => (
                  <tr
                    key={alert._id}
                    className={`border-t transition ${
                      !alert.acknowledged
                        ? "bg-amber-50 hover:bg-amber-100"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    {/* EMPLOYEE */}
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {alert.employeeName}
                    </td>

                    {/* DEPARTMENT */}
                    <td className="px-6 py-4 text-slate-600">
                      {alert.department}
                    </td>

                    {/* MANAGER */}
                    <td className="px-6 py-4 text-slate-600">
                      {alert.manager?.name || "—"}
                    </td>

                    {/* REASON */}
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                        {alert.reason}
                      </span>
                    </td>

                    {/* RISK */}
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                        {alert.riskLevel}
                      </span>
                    </td>

                    {/* SCORE */}
                    <td className="px-6 py-4 font-bold">
                      {alert.score}%
                    </td>

                    {/* STATUS */}
                    <td className="px-6 py-4">
                      {alert.acknowledged ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                          <CheckCircle size={14} /> Acknowledged
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-700">
                          <Clock size={14} /> Pending
                        </span>
                      )}
                    </td>

                    {/* ACTION */}
                    <td className="px-6 py-4">
                      {!alert.acknowledged && (
                        <button
                          onClick={() => acknowledgeAlert(alert._id)}
                          disabled={ackLoading === alert._id}
                          className="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60 flex items-center gap-2"
                        >
                          {ackLoading === alert._id ? (
                            <>
                              <Loader2 size={14} className="animate-spin" />
                              Saving…
                            </>
                          ) : (
                            "Acknowledge"
                          )}
                        </button>
                      )}
                    </td>

                    {/* DATE */}
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(alert.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* EMPTY */}
        {!loading && alerts.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            <Bell size={48} className="mx-auto mb-4 opacity-30" />
            No alerts found
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="flex items-center justify-center py-16 text-slate-500 gap-2">
            <Loader2 className="animate-spin" />
            Loading alerts…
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

export default Alerts;
