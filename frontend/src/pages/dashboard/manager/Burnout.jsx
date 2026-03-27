import { useEffect, useState, useMemo } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout';
import axios from 'axios';
import { Users, Filter, Search } from 'lucide-react';

const API = import.meta.env.VITE_API_URL;

const RISK_LEVELS = ['All', 'High Risk', 'Moderate Risk', 'Low Risk'];

const ManagerBurnout = () => {
  const [teamBurnout, setTeamBurnout] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [scoreRange, setScoreRange] = useState([0, 100]);
  const [searchTerm, setSearchTerm] = useState('');

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  };

  useEffect(() => {
    loadTeamBurnout();
  }, []);

  const loadTeamBurnout = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/burnout/team`, authHeader);
      setTeamBurnout(res.data.data || []);
      setError('');
    } catch (err) {
      console.error('Failed to load team burnout', err);
      setError('Unable to load team burnout data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const getRiskBadge = (score) => {
    if (score >= 75) return 'bg-red-100 text-red-700';
    if (score >= 50) return 'bg-yellow-100 text-yellow-700';
    return 'bg-green-100 text-green-700';
  };

  const getRiskLabel = (score) => {
    if (score >= 75) return 'High Risk';
    if (score >= 50) return 'Moderate Risk';
    return 'Low Risk';
  };

  // Filtering logic
  const filteredData = useMemo(() => {
    return teamBurnout.filter((item) => {
      const riskLabel = getRiskLabel(item.score);

      // Filter by risk level
      if (riskFilter !== 'All' && riskLabel !== riskFilter) return false;

      // Filter by score range
      if (item.score < scoreRange[0] || item.score > scoreRange[1]) return false;

      // Filter by search term (name or email)
      const search = searchTerm.trim().toLowerCase();
      if (search.length > 0) {
        const name = item.employee?.name?.toLowerCase() || '';
        const email = item.employee?.email?.toLowerCase() || '';
        if (!name.includes(search) && !email.includes(search)) return false;
      }

      return true;
    });
  }, [teamBurnout, riskFilter, scoreRange, searchTerm]);

  // Handle min score input change
  const handleMinScoreChange = (e) => {
    const val = Number(e.target.value);
    if (!isNaN(val) && val >= 0 && val <= scoreRange[1]) {
      setScoreRange([val, scoreRange[1]]);
    }
  };

  // Handle max score input change
  const handleMaxScoreChange = (e) => {
    const val = Number(e.target.value);
    if (!isNaN(val) && val >= scoreRange[0] && val <= 100) {
      setScoreRange([scoreRange[0], val]);
    }
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 max-w-6xl mx-auto px-4 sm:px-0">
        <div className="flex items-center gap-3">
          <Users className="text-indigo-600" size={28} />
          <h1 className="text-3xl font-extrabold text-slate-900">Team Burnout Overview</h1>
        </div>
        <p className="text-gray-600 max-w-lg">
          Monitor burnout risk levels across your team. Use filters and search to find employees quickly.
        </p>
      </div>

      {/* Filters Panel */}
      <div className="flex flex-col md:flex-row md:items-center md:gap-6 mb-8 max-w-6xl mx-auto px-4 sm:px-0 space-y-4 md:space-y-0">
        {/* Risk Level Filter */}
        <div className="flex items-center gap-2">
          <Filter className="text-indigo-600" size={20} />
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {RISK_LEVELS.map((risk) => (
              <option key={risk} value={risk}>
                {risk}
              </option>
            ))}
          </select>
        </div>

        {/* Score Range Filter */}
        <div className="flex flex-col max-w-xs w-full">
          <label className="text-sm font-semibold mb-1 text-gray-700">
            Burnout Score Range: {scoreRange[0]} - {scoreRange[1]}
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              min={0}
              max={scoreRange[1]}
              value={scoreRange[0]}
              onChange={handleMinScoreChange}
              className="w-20 rounded-md border border-gray-300 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Minimum burnout score"
            />
            <span className="flex items-center text-gray-500 select-none">to</span>
            <input
              type="number"
              min={scoreRange[0]}
              max={100}
              value={scoreRange[1]}
              onChange={handleMaxScoreChange}
              className="w-20 rounded-md border border-gray-300 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Maximum burnout score"
            />
          </div>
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
        <p className="text-center text-gray-600 py-12 text-lg">Loading team data...</p>
      ) : filteredData.length === 0 ? (
        <p className="text-center text-gray-500 py-16 text-lg">
          No burnout data available matching the filters.
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl shadow-lg max-w-7xl mx-auto border border-gray-200">
          <table className="min-w-full border-collapse">
            <thead className="bg-indigo-50 text-indigo-700 text-sm font-semibold uppercase tracking-wide">
              <tr>
                <th className="p-4 text-left">Employee</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-center">Burnout Score</th>
                <th className="p-4 text-center">Risk Level</th>
                <th className="p-4 text-center">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => (
                <tr
                  key={item._id}
                  className="border-t hover:bg-indigo-50 transition-colors cursor-pointer"
                >
                  <td className="p-4 font-medium text-indigo-900">{item.employee?.name || '—'}</td>
                  <td className="p-4 text-indigo-700">{item.employee?.email || '—'}</td>
                  <td className="p-4 text-center font-semibold text-indigo-800">{item.score}</td>
                  <td className="p-4 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getRiskBadge(
                        item.score
                      )}`}
                    >
                      {getRiskLabel(item.score)}
                    </span>
                  </td>
                  <td className="p-4 text-center text-gray-500">
                    {new Date(item.updatedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ManagerBurnout;
