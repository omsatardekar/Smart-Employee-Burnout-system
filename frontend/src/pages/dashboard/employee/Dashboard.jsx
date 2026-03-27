import { useEffect, useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout';
import axios from 'axios';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const API = import.meta.env.VITE_API_URL;

const Dashboard = () => {
  const [burnout, setBurnout] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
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
      console.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const averageHours =
    logs.length > 0
      ? (
          logs.reduce((sum, l) => sum + l.hours, 0) / logs.length
        ).toFixed(1)
      : 0;

  const workloadNote = () => {
    if (!burnout) return '';
    if (burnout.riskLevel === 'HIGH')
      return '⚠️ Your workload is high. Consider discussing this with your manager.';
    if (burnout.riskLevel === 'MEDIUM')
      return '⚠️ You are approaching burnout. Try to maintain balance.';
    return '✅ Your workload looks healthy. Keep it up!';
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-gray-600">Loading dashboard...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-2">
        Employee Dashboard
      </h1>

      <p className="text-gray-600 mb-8">
        Overview of your workload, performance, and well-being.
      </p>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-sm text-gray-500 mb-1">
            Burnout Score
          </p>
          <p className="text-3xl font-bold">
            {burnout?.score || 0}%
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-sm text-gray-500 mb-1">
            Risk Level
          </p>
          <p
            className={`text-2xl font-bold ${
              burnout?.riskLevel === 'HIGH'
                ? 'text-red-600'
                : burnout?.riskLevel === 'MEDIUM'
                ? 'text-yellow-600'
                : 'text-green-600'
            }`}
          >
            {burnout?.riskLevel || '—'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-sm text-gray-500 mb-1">
            Avg. Hours (Last 7 Days)
          </p>
          <p className="text-3xl font-bold">
            {averageHours}
          </p>
        </div>
      </div>

      {/* WORKLOAD NOTE */}
      <div
        className={`p-5 rounded-xl mb-8 ${
          burnout?.riskLevel === 'HIGH'
            ? 'bg-red-50 text-red-700'
            : burnout?.riskLevel === 'MEDIUM'
            ? 'bg-yellow-50 text-yellow-700'
            : 'bg-green-50 text-green-700'
        }`}
      >
        <p className="font-medium">
          {workloadNote()}
        </p>
      </div>

      {/* WORK HOURS CHART */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-4">
          Work Hours – Last 7 Days
        </h2>

        {logs.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={logs}>
              <XAxis
                dataKey="createdAt"
                tickFormatter={(d) =>
                  new Date(d).toLocaleDateString()
                }
              />
              <YAxis />
              <Tooltip />
              <Bar dataKey="hours" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500">
            No work logs available.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
