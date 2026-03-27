import { useEffect, useState, useMemo } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout';
import axios from 'axios';
import { BarChart2, Search, Filter } from 'lucide-react';

const API = import.meta.env.VITE_API_URL;

const TRENDS = ['All', 'UP', 'DOWN', 'STABLE'];

const ManagerPerformance = () => {
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [trendFilter, setTrendFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  };

  useEffect(() => {
    loadTeamPerformance();
  }, []);

  const loadTeamPerformance = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await axios.get(`${API}/api/analytics/team-performance`, authHeader);
      setPerformance(res.data.data || []);
    } catch (err) {
      console.error('Failed to load team performance', err);
      setError('Unable to load team performance data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Filtered data based on trend and search
  const filteredData = useMemo(() => {
    return performance.filter((p) => {
      if (trendFilter !== 'All' && p.trend !== trendFilter) return false;

      const search = searchTerm.trim().toLowerCase();
      if (search.length > 0) {
        const name = p.employee?.name?.toLowerCase() || '';
        const email = p.employee?.email?.toLowerCase() || '';
        if (!name.includes(search) && !email.includes(search)) return false;
      }

      return true;
    });
  }, [performance, trendFilter, searchTerm]);

  // Badge styles for trend
  const getTrendBadge = (trend) => {
    switch (trend) {
      case 'UP':
        return 'bg-green-100 text-green-700';
      case 'DOWN':
        return 'bg-red-100 text-red-700';
      case 'STABLE':
        return 'bg-gray-200 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 max-w-6xl mx-auto px-4 sm:px-0">
        <div className="flex items-center gap-3">
          <BarChart2 className="text-indigo-600" size={28} />
          <h1 className="text-3xl font-extrabold text-slate-900">Team Performance</h1>
        </div>
        <p className="text-gray-600 max-w-lg">
          Track your team’s performance trends and average working hours. Use filters and search to quickly find employees.
        </p>
      </div>

      {/* Filters Panel */}
      <div className="flex flex-col md:flex-row md:items-center md:gap-6 mb-8 max-w-6xl mx-auto px-4 sm:px-0 space-y-4 md:space-y-0">
        {/* Trend Filter */}
        <div className="flex items-center gap-2">
          <Filter className="text-indigo-600" size={20} />
          <select
            value={trendFilter}
            onChange={(e) => setTrendFilter(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Filter by performance trend"
          >
            {TRENDS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Search Box */}
        <div className="relative max-w-sm w-full">
          <input
            type="search"
            placeholder="Search by employee name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-md border border-gray-300 py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Search employees"
          />
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      {/* Error & Loading */}
      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-6 max-w-6xl mx-auto px-4 sm:px-0">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-center text-gray-600 py-12 text-lg">Loading team performance data...</p>
      ) : filteredData.length === 0 ? (
        <p className="text-center text-gray-500 py-16 text-lg">No performance data available matching the filters.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl shadow-lg max-w-7xl mx-auto border border-gray-200">
          <table className="min-w-full border-collapse">
            <thead className="bg-indigo-50 text-indigo-700 text-sm font-semibold uppercase tracking-wide">
              <tr>
                <th className="p-4 text-left">Employee</th>
                <th className="p-4 text-center">Performance Score</th>
                <th className="p-4 text-center">Trend</th>
                <th className="p-4 text-center">Avg Hours</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((p) => (
                <tr
                  key={p.employee?._id || p._id}
                  className="border-t hover:bg-indigo-50 transition-colors cursor-pointer"
                >
                  <td className="p-4 font-medium text-indigo-900">{p.employee?.name || '—'}</td>
                  <td className="p-4 text-center text-indigo-800 font-semibold">{p.score}</td>
                  <td className="p-4 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getTrendBadge(p.trend)}`}>
                      {p.trend}
                    </span>
                  </td>
                  <td className="p-4 text-center text-gray-700">{p.metrics?.avgHours?.toFixed(1) || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ManagerPerformance;
