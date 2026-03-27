import { useEffect, useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

const ManagerWorkLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  };

  useEffect(() => {
    loadTeamLogs();
  }, []);

  const loadTeamLogs = async () => {
    try {
      const res = await axios.get(
        `${API}/api/worklogs/team`,
        authHeader
      );
      setLogs(res.data.data || []);
    } catch (err) {
      console.error('Failed to load team work logs');
      setError('Unable to load team work logs');
    } finally {
      setLoading(false);
    }
  };

  const getHoursBadge = (hours) => {
    if (hours >= 9) return 'bg-red-100 text-red-700';
    if (hours >= 7) return 'bg-yellow-100 text-yellow-700';
    return 'bg-green-100 text-green-700';
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-2">
        Team Work Logs
      </h1>

      <p className="text-gray-600 mb-6">
        Review daily work logs submitted by your team members.
      </p>

      {loading && (
        <p className="text-gray-500">
          Loading team work logs...
        </p>
      )}

      {error && (
        <p className="text-red-600">{error}</p>
      )}

      {!loading && logs.length === 0 && (
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">
            No work logs submitted by your team yet.
          </p>
        </div>
      )}

      {!loading && logs.length > 0 && (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Employee</th>
                <th className="p-3">Date</th>
                <th className="p-3">Hours</th>
                <th className="p-3">Task Summary</th>
              </tr>
            </thead>

            <tbody>
              {logs.map(log => (
                <tr
                  key={log._id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-3 font-medium">
                    {log.employee?.name}
                    <p className="text-sm text-gray-500">
                      {log.employee?.email}
                    </p>
                  </td>

                  <td className="p-3 text-gray-600">
                    {new Date(log.date || log.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-sm font-semibold ${getHoursBadge(
                        log.hours
                      )}`}
                    >
                      {log.hours} hrs
                    </span>
                  </td>

                  <td className="p-3 max-w-md text-gray-700">
                    {log.task}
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

export default ManagerWorkLogs;
