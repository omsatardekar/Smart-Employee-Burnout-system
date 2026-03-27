import { useEffect, useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

const EmployeeWorkLogs = () => {
  const [hours, setHours] = useState('');
  const [task, setTask] = useState('');
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const res = await axios.get(
        `${API}/api/worklogs/my`,
        authHeader
      );
      setLogs(res.data.data || []);
    } catch (err) {
      console.error('Failed to load work logs');
    }
  };

  const submitLog = async () => {
    if (!hours || !task) {
      setError('Please enter hours and task summary');
      return;
    }

    if (Number(hours) <= 0 || Number(hours) > 24) {
      setError('Hours worked must be between 1 and 24');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await axios.post(
        `${API}/api/worklogs`,
        {
          hours: Number(hours),
          task
        },
        authHeader
      );

      await axios.post(
        `${API}/api/burnout/calculate`,
        {},
        authHeader
      );

      setHours('');
      setTask('');
      loadLogs();
    } catch (err) {
      console.error('Failed to submit log');
      setError('Failed to submit log. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-4 text-slate-900">
        Daily Work Logs
      </h1>

      <p className="text-gray-600 mb-8 max-w-xl">
        Log your daily work hours to help monitor workload and well-being. 
        Keeping consistent logs ensures better workload balance.
      </p>

      {/* LOG FORM */}
      <section className="bg-white rounded-2xl shadow-md p-8 mb-10 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-6 text-slate-800">
          Submit Today’s Log
        </h2>

        {error && (
          <div className="mb-5 p-3 rounded bg-red-100 text-red-700 font-medium">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <input
            type="number"
            min="1"
            max="24"
            step="0.1"
            placeholder="Hours Worked"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />

          <input
            type="text"
            placeholder="Work Summary / Tasks"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 md:col-span-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={submitLog}
            disabled={loading}
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg shadow hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
          >
            {loading ? 'Submitting...' : 'Submit Log'}
          </button>
        </div>
      </section>

      {/* LOG HISTORY */}
      <section className="bg-white rounded-2xl shadow-md overflow-x-auto max-w-6xl mx-auto">
        <h2 className="font-semibold p-6 border-b border-gray-200 text-slate-800 text-xl">
          Previous Logs
        </h2>

        {logs.length > 0 ? (
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-50 text-left text-gray-700 uppercase text-sm tracking-wide">
              <tr>
                <th className="p-4 border-b border-gray-200">Date</th>
                <th className="p-4 border-b border-gray-200">Hours</th>
                <th className="p-4 border-b border-gray-200">Summary</th>
              </tr>
            </thead>

            <tbody>
              {logs.map((log) => (
                <tr
                  key={log._id}
                  className="border-b border-gray-100 hover:bg-indigo-50 transition"
                >
                  <td className="p-4 text-gray-600">
                    {new Date(log.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 font-medium text-indigo-700">
                    {log.hours}
                  </td>
                  <td className="p-4 text-gray-700">{log.task}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center text-gray-500 py-10">
            No work logs submitted yet.
          </p>
        )}
      </section>
    </DashboardLayout>
  );
};

export default EmployeeWorkLogs;
