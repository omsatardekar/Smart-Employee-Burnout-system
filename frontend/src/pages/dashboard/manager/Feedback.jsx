import { useEffect, useState, useMemo } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout';
import axios from 'axios';
import { Users, Filter, Search, CalendarDays } from 'lucide-react';

const API = import.meta.env.VITE_API_URL;

const ManagerFeedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('All'); // Options: All, Last 7 days, Last 30 days

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  };

  useEffect(() => {
    loadTeamFeedback();
  }, []);

  const loadTeamFeedback = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/feedback/team`, authHeader);
      setFeedback(res.data.data || []);
      setError('');
    } catch (err) {
      console.error('Failed to load team feedback', err);
      setError('Unable to load team feedback. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Filter feedback by search and date
  const filteredFeedback = useMemo(() => {
    const now = new Date();
    return feedback.filter((f) => {
      // Search filter (name or email)
      const search = searchTerm.trim().toLowerCase();
      if (search.length > 0) {
        const name = f.employee?.name?.toLowerCase() || '';
        const email = f.employee?.email?.toLowerCase() || '';
        if (!name.includes(search) && !email.includes(search)) return false;
      }

      // Date filter
      if (dateFilter !== 'All') {
        const feedbackDate = new Date(f.date);
        const diffDays = (now - feedbackDate) / (1000 * 3600 * 24);
        if (dateFilter === 'Last 7 days' && diffDays > 7) return false;
        if (dateFilter === 'Last 30 days' && diffDays > 30) return false;
      }

      return true;
    });
  }, [feedback, searchTerm, dateFilter]);

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <Users className="text-indigo-600" size={28} />
          <h1 className="text-3xl font-extrabold text-slate-900">Team Feedback</h1>
        </div>
        <p className="text-gray-600 max-w-lg">
          Feedback submitted by your team members. Use filters and search to find feedback quickly.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:gap-6 mb-8 space-y-4 md:space-y-0 max-w-5xl">
        {/* Search */}
        <div className="relative max-w-sm w-full">
          <input
            type="search"
            placeholder="Search by employee name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-md border border-gray-300 py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>

        {/* Date Filter */}
        <div className="flex items-center gap-2">
          <CalendarDays className="text-indigo-600" size={20} />
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">All Dates</option>
            <option value="Last 7 days">Last 7 days</option>
            <option value="Last 30 days">Last 30 days</option>
          </select>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-6 max-w-5xl">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <p className="text-center text-gray-600 py-12 text-lg">Loading team feedback...</p>
      ) : filteredFeedback.length === 0 ? (
        <p className="text-center text-gray-500 py-16 text-lg">
          No feedback submitted by your team matching the filters.
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl shadow-lg max-w-7xl mx-auto border border-gray-200">
          <table className="min-w-full border-collapse">
            <thead className="bg-indigo-50 text-indigo-700 text-sm font-semibold uppercase tracking-wide">
              <tr>
                <th className="p-4 text-left">Employee</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-center">Stress</th>
                <th className="p-4 text-center">Workload</th>
                <th className="p-4 text-center">Satisfaction</th>
                <th className="p-4 text-left">Comments</th>
              </tr>
            </thead>
            <tbody>
              {filteredFeedback.map((f) => (
                <tr
                  key={f._id}
                  className="border-t hover:bg-indigo-50 transition-colors cursor-pointer"
                >
                  <td className="p-4 font-medium text-indigo-900">{f.employee?.name || '—'}</td>
                  <td className="p-4 text-indigo-700">{new Date(f.date).toLocaleDateString()}</td>
                  <td className="p-4 text-center font-semibold text-indigo-800">{f.stressLevel}/10</td>
                  <td className="p-4 text-center font-semibold text-indigo-800">{f.workloadLevel}/10</td>
                  <td className="p-4 text-center">
                    <span
                      className={`px-2 py-1 rounded text-sm font-semibold ${
                        f.jobSatisfaction <= 4
                          ? 'bg-red-100 text-red-700'
                          : f.jobSatisfaction <= 7
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {f.jobSatisfaction}/10
                    </span>
                  </td>
                  <td className="p-4 text-indigo-700 max-w-xl truncate">{f.comments || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ManagerFeedback;
