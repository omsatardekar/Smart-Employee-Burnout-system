import { useEffect, useState, useMemo } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import axios from "axios";

import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line
} from "recharts";

const API = import.meta.env.VITE_API_URL;

const COLORS = {
  LOW: "#22c55e",
  MEDIUM: "#facc15",
  HIGH: "#ef4444",
  HEALTHY: "#22c55e",
  WATCH: "#facc15",
  CRITICAL: "#ef4444"
};

const HRCharts = () => {
  const [data, setData] = useState([]);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  };

  useEffect(() => {
    axios
      .get(`${API}/api/burnout/all`, authHeader)
      .then(res => setData(res.data.data || []))
      .catch(console.error);
  }, []);

  /* ================= KPIs ================= */
  const totalEmployees = data.length;
  const highRiskCount = data.filter(d => d.riskLevel === "HIGH").length;
  const avgScore =
    data.reduce((sum, d) => sum + d.score, 0) / (data.length || 1);

  /* ================= RISK DISTRIBUTION ================= */
  const riskDistribution = ["LOW", "MEDIUM", "HIGH"].map(level => ({
    name: level,
    value: data.filter(d => d.riskLevel === level).length
  }));

  /* ================= AVG SCORE BY RISK ================= */
  const avgScoreByRisk = useMemo(() => {
    const map = {};
    data.forEach(d => {
      if (!map[d.riskLevel]) {
        map[d.riskLevel] = { risk: d.riskLevel, total: 0, count: 0 };
      }
      map[d.riskLevel].total += d.score;
      map[d.riskLevel].count += 1;
    });
    return Object.values(map).map(r => ({
      risk: r.risk,
      avgScore: Math.round(r.total / r.count)
    }));
  }, [data]);

  /* ================= EMPLOYEES PER RISK ================= */
  const employeesPerRisk = riskDistribution;

  /* ================= TREND ================= */
  const scoreTrend = useMemo(() => {
    const map = {};
    data.forEach(d => {
      const date = new Date(d.createdAt).toLocaleDateString();
      if (!map[date]) map[date] = { date, total: 0, count: 0 };
      map[date].total += d.score;
      map[date].count += 1;
    });
    return Object.values(map).map(d => ({
      date: d.date,
      avgScore: Math.round(d.total / d.count)
    }));
  }, [data]);

  /* ================= SEVERITY BANDS ================= */
  const severityBands = useMemo(() => {
    const bands = { HEALTHY: 0, WATCH: 0, CRITICAL: 0 };

    data.forEach(d => {
      if (d.score <= 40) bands.HEALTHY++;
      else if (d.score <= 70) bands.WATCH++;
      else bands.CRITICAL++;
    });

    return Object.keys(bands).map(key => ({
      name: key,
      value: bands[key]
    }));
  }, [data]);

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-10 text-gray-900">
        Workforce Burnout Analytics
      </h1>

      {/* ================= KPI CARDS ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <KPI label="Employees" value={totalEmployees} />
        <KPI label="High Risk Employees" value={highRiskCount} />
        <KPI label="Avg Burnout Score" value={`${Math.round(avgScore)}%`} />
        <KPI label="Risk Levels" value="3" />
      </div>

      {/* ================= ROW 1 ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <ChartCard title="Risk Distribution">
          <ResponsiveContainer height={300}>
            <PieChart>
              <Pie
                data={riskDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={110}
                label
              >
                {riskDistribution.map(d => (
                  <Cell key={d.name} fill={COLORS[d.name]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Average Burnout Score by Risk Level">
          <ResponsiveContainer height={300}>
            <BarChart data={avgScoreByRisk}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="risk" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avgScore" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* ================= ROW 2 ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
        <ChartCard title="Employees per Risk Level">
          <ResponsiveContainer height={280}>
            <BarChart data={employeesPerRisk} layout="vertical">
              <XAxis type="number" allowDecimals={false} />
              <YAxis type="category" dataKey="name" />
              <Tooltip />
              <Bar
                dataKey="value"
                fill="#8884d8"
                radius={[0, 8, 8, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Burnout Severity Bands">
          <ResponsiveContainer height={280}>
            <BarChart data={severityBands}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value">
                {severityBands.map(b => (
                  <Cell key={b.name} fill={COLORS[b.name]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* ================= TREND ================= */}
      <ChartCard title="Burnout Trend Over Time" className="mt-12">
        <ResponsiveContainer height={300}>
          <LineChart data={scoreTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="avgScore"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </DashboardLayout>
  );
};

/* ================= UI HELPERS ================= */
const KPI = ({ label, value }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm text-center hover:shadow-md transition">
    <p className="text-gray-500 text-sm">{label}</p>
    <p className="text-3xl font-extrabold mt-2">{value}</p>
  </div>
);

const ChartCard = ({ title, children, className = "" }) => (
  <div className={`bg-white p-6 rounded-2xl shadow-sm ${className}`}>
    <h3 className="font-semibold mb-4 text-gray-800">{title}</h3>
    {children}
  </div>
);

export default HRCharts;
