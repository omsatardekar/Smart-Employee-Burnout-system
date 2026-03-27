import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import axios from 'axios';
import { Users, BarChart2, Activity, AlertCircle } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const API = import.meta.env.VITE_API_URL;

const COLORS = ['#f87171', '#fbbf24', '#34d399']; // red, yellow, green for burnout risk

const ManagerDashboard = () => {
  const [teamMembersCount, setTeamMembersCount] = useState(0);
  const [avgBurnoutScore, setAvgBurnoutScore] = useState(0);
  const [burnoutDistribution, setBurnoutDistribution] = useState({
    high: 0,
    moderate: 0,
    low: 0,
  });
  const [avgPerformanceScore, setAvgPerformanceScore] = useState(0);
  const [performanceTrendData, setPerformanceTrendData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      // Fetch burnout data
      const burnoutRes = await axios.get(`${API}/api/burnout/team`, authHeader);
      const burnoutData = burnoutRes.data.data || [];

      // Fetch performance data
      const perfRes = await axios.get(`${API}/api/analytics/team-performance`, authHeader);
      const perfData = perfRes.data.data || [];

      // Calculate team members count dynamically from the bigger data set (whichever is bigger)
      const membersCountFromBurnout = burnoutData.length;
      const membersCountFromPerf = perfData.length;
      setTeamMembersCount(Math.max(membersCountFromBurnout, membersCountFromPerf));

      if (burnoutData.length > 0) {
        const totalBurnoutScore = burnoutData.reduce((sum, item) => sum + item.score, 0);
        setAvgBurnoutScore((totalBurnoutScore / burnoutData.length).toFixed(1));

        setBurnoutDistribution({
          high: burnoutData.filter((i) => i.score >= 75).length,
          moderate: burnoutData.filter((i) => i.score >= 50 && i.score < 75).length,
          low: burnoutData.filter((i) => i.score < 50).length,
        });
      } else {
        setAvgBurnoutScore(0);
        setBurnoutDistribution({ high: 0, moderate: 0, low: 0 });
      }

      if (perfData.length > 0) {
        const totalPerfScore = perfData.reduce((sum, item) => sum + item.score, 0);
        setAvgPerformanceScore((totalPerfScore / perfData.length).toFixed(1));

        // Calculate trend counts for bar chart
        const trendsCount = { UP: 0, DOWN: 0, STABLE: 0 };
        perfData.forEach((item) => {
          const trend = item.trend || 'STABLE';
          trendsCount[trend] = (trendsCount[trend] || 0) + 1;
        });

        setPerformanceTrendData([
          { name: 'Up', count: trendsCount.UP || 0, color: '#34d399' },
          { name: 'Down', count: trendsCount.DOWN || 0, color: '#f87171' },
          { name: 'Stable', count: trendsCount.STABLE || 0, color: '#9ca3af' },
        ]);
      } else {
        setAvgPerformanceScore(0);
        setPerformanceTrendData([]);
      }
    } catch (err) {
      console.error('Failed to load manager dashboard data', err);
      setError('Failed to load dashboard data. Please try again later.');
      setTeamMembersCount(0);
      setAvgBurnoutScore(0);
      setBurnoutDistribution({ high: 0, moderate: 0, low: 0 });
      setAvgPerformanceScore(0);
      setPerformanceTrendData([]);
    } finally {
      setLoading(false);
    }
  };

  // Data for burnout pie chart
  const burnoutPieData = [
    { name: 'High Risk', value: burnoutDistribution.high, color: COLORS[0] },
    { name: 'Moderate Risk', value: burnoutDistribution.moderate, color: COLORS[1] },
    { name: 'Low Risk', value: burnoutDistribution.low, color: COLORS[2] },
  ];

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-2 text-slate-900">Manager Dashboard</h1>
      <p className="text-gray-600 mb-8 max-w-3xl">
        Monitor your team’s key metrics including member count, burnout risk, and performance trends.
      </p>

      {loading ? (
        <p className="text-center text-gray-600 py-20 text-lg">Loading dashboard data...</p>
      ) : error ? (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-6 max-w-4xl">{error}</div>
      ) : (
        <>
          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 max-w-6xl">
            <div className="bg-white p-6 rounded-xl shadow flex items-center gap-4 border border-gray-200">
              <Users className="text-indigo-600" size={48} />
              <div>
                <p className="text-gray-500">Team Members</p>
                <p className="text-3xl font-bold text-indigo-900">{teamMembersCount}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow flex items-center gap-4 border border-gray-200">
              <AlertCircle className="text-red-500" size={48} />
              <div>
                <p className="text-gray-500">Avg Burnout Score</p>
                <p className="text-3xl font-bold text-red-700">{avgBurnoutScore}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow flex items-center gap-4 border border-gray-200">
              <BarChart2 className="text-green-600" size={48} />
              <div>
                <p className="text-gray-500">Avg Performance Score</p>
                <p className="text-3xl font-bold text-green-800">{avgPerformanceScore}</p>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Burnout Risk Pie Chart */}
            <section className="bg-white rounded-xl shadow p-6 border border-gray-200">
              <h2 className="text-xl font-semibold mb-6 text-slate-800 flex items-center gap-2">
                <AlertCircle className="text-red-500" size={24} />
                Burnout Risk Distribution
              </h2>
              {burnoutPieData.reduce((acc, cur) => acc + cur.value, 0) === 0 ? (
                <p className="text-gray-500 text-center py-20">No burnout data available</p>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={burnoutPieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {burnoutPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </section>

            {/* Performance Trend Bar Chart */}
            <section className="bg-white rounded-xl shadow p-6 border border-gray-200">
              <h2 className="text-xl font-semibold mb-6 text-slate-800 flex items-center gap-2">
                <BarChart2 className="text-green-600" size={24} />
                Performance Trends
              </h2>
              {performanceTrendData.length === 0 ? (
                <p className="text-gray-500 text-center py-20">No performance data available</p>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={performanceTrendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="name" stroke="#8884d8" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#34d399" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </section>
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default ManagerDashboard;
