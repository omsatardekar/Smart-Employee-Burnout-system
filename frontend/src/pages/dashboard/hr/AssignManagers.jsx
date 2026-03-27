import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import { getUsers } from "../../../api/hr.api";
import axios from "axios";
import {
  Users,
  UserCog,
  Briefcase,
  Loader2
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const AssignManagers = () => {
  const [employees, setEmployees] = useState([]);
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await getUsers();
      const users = res.data.data;

      setEmployees(users.filter((u) => u.role === "EMPLOYEE"));
      setManagers(users.filter((u) => u.role === "MANAGER"));
    } catch (err) {
      console.error("Failed to load users", err);
    } finally {
      setLoading(false);
    }
  };

  const assignManager = async (employeeId, managerId) => {
    try {
      await axios.patch(
        `${API}/api/hr/assign-manager`,
        { employeeId, managerId },
        authHeader
      );
      loadUsers();
    } catch (err) {
      console.error("Failed to assign manager", err);
    }
  };

  return (
    <DashboardLayout>

      {/* ================= HEADER ================= */}
      <div className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-2">
            <UserCog className="text-indigo-600" />
            Assign Managers
          </h1>
          <p className="text-slate-500 mt-1">
            Assign or update reporting managers for employees
          </p>
        </div>
      </div>

      {/* ================= CARD ================= */}
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">

        {/* CARD HEADER */}
        <div className="px-6 py-4 border-b bg-slate-50 flex items-center gap-2">
          <Users className="text-indigo-600" />
          <h2 className="font-semibold text-slate-800">
            Employee Manager Mapping
          </h2>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-100 text-slate-600 text-sm uppercase tracking-wide">
              <tr>
                <th className="p-4 text-left">Employee</th>
                <th className="p-4 text-left">Department</th>
                <th className="p-4 text-left">Current Manager</th>
                <th className="p-4 text-left">Assign Manager</th>
              </tr>
            </thead>

            <tbody>
              {!loading &&
                employees.map((emp) => {
                  const currentManager = managers.find(
                    (m) => m._id === emp.managerId
                  );

                  return (
                    <tr
                      key={emp._id}
                      className="border-t hover:bg-slate-50 transition"
                    >
                      {/* EMPLOYEE */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                            {emp.name.charAt(0)}
                          </div>
                          <span className="font-semibold text-slate-800">
                            {emp.name}
                          </span>
                        </div>
                      </td>

                      {/* DEPARTMENT */}
                      <td className="p-4 text-slate-600 flex items-center gap-2">
                        <Briefcase size={16} className="text-slate-400" />
                        {emp.department || "Unassigned"}
                      </td>

                      {/* CURRENT MANAGER */}
                      <td className="p-4">
                        {currentManager ? (
                          <span className="text-emerald-600 font-medium">
                            {currentManager.name}
                          </span>
                        ) : (
                          <span className="text-amber-600 font-medium">
                            Not Assigned
                          </span>
                        )}
                      </td>

                      {/* ASSIGN */}
                      <td className="p-4">
                        <select
                          className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          value={emp.managerId || ""}
                          onChange={(e) =>
                            assignManager(emp._id, e.target.value || null)
                          }
                        >
                          <option value="">— No Manager —</option>
                          {managers.map((mgr) => (
                            <option key={mgr._id} value={mgr._id}>
                              {mgr.name}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

        {/* EMPTY STATE */}
        {!loading && employees.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            <Users className="mx-auto mb-4 opacity-30" size={48} />
            No employees found
          </div>
        )}

        {/* LOADING STATE */}
        {loading && (
          <div className="flex items-center justify-center py-16 text-slate-500 gap-2">
            <Loader2 className="animate-spin" />
            Loading employees…
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AssignManagers;
