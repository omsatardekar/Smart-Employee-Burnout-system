import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import { getUsers, updateDepartment } from "../../../api/hr.api";
import CreateUserModal from "../../../components/hr/CreateUserModal";
import {
  Users,
  UserPlus,
  Filter,
  Building2,
  Mail,
  ShieldCheck
} from "lucide-react";

const DEPARTMENTS = [
  "Engineering",
  "HR",
  "Finance",
  "Marketing",
  "Operations"
];

const roleStyles = {
  EMPLOYEE: "bg-blue-100 text-blue-700",
  MANAGER: "bg-emerald-100 text-emerald-700",
  HR: "bg-purple-100 text-purple-700"
};

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [showCreate, setShowCreate] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await getUsers();
      setUsers(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers =
    filter === "ALL"
      ? users
      : users.filter((u) => u.role === filter);

  const handleDepartmentChange = async (userId, department) => {
    await updateDepartment({ userId, department });
    loadUsers();
  };

  return (
    <DashboardLayout>

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-2">
            <Users className="text-indigo-600" />
            User Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage users, roles, and department assignments
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Filter className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <select
              className="pl-10 pr-4 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="ALL">All Users</option>
              <option value="EMPLOYEE">Employees</option>
              <option value="MANAGER">Managers</option>
              <option value="HR">HR</option>
            </select>
          </div>

          <button
            onClick={() => setShowCreate(true)}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow hover:bg-indigo-700 transition"
          >
            <UserPlus size={18} />
            Create User
          </button>
        </div>
      </div>

      {/* ================= TABLE CARD ================= */}
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">

        {/* TABLE HEADER */}
        <div className="px-6 py-4 border-b bg-slate-50 flex items-center gap-2">
          <ShieldCheck className="text-indigo-600" />
          <h2 className="font-semibold text-slate-800">
            Registered Users
          </h2>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-100 text-slate-600 text-sm uppercase tracking-wide">
              <tr>
                <th className="p-4 text-left">User</th>
                <th className="p-4 text-left">Role</th>
                <th className="p-4 text-left">Department</th>
                <th className="p-4 text-left">Manager</th>
              </tr>
            </thead>

            <tbody>
              {!loading &&
                filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-t hover:bg-slate-50 transition"
                  >
                    {/* USER */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">
                            {user.name}
                          </p>
                          <p className="text-sm text-slate-500 flex items-center gap-1">
                            <Mail size={14} />
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* ROLE */}
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${roleStyles[user.role]}`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* DEPARTMENT */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Building2 size={16} className="text-slate-400" />
                        <select
                          className="border rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          value={user.department || ""}
                          onChange={(e) =>
                            handleDepartmentChange(
                              user._id,
                              e.target.value
                            )
                          }
                        >
                          <option value="">Unassigned</option>
                          {DEPARTMENTS.map((dep) => (
                            <option key={dep} value={dep}>
                              {dep}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>

                    {/* MANAGER */}
                    <td className="p-4 text-sm">
                      {user.role === "EMPLOYEE" ? (
                        user.managerId ? (
                          <span className="text-emerald-600 font-medium">
                            Assigned
                          </span>
                        ) : (
                          <span className="text-amber-600 font-medium">
                            Not Assigned
                          </span>
                        )
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* EMPTY STATE */}
        {!loading && filteredUsers.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            <Users className="mx-auto mb-4 opacity-30" size={48} />
            No users found for this filter
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="text-center py-16 text-slate-500">
            Loading users…
          </div>
        )}
      </div>

      {/* CREATE USER MODAL */}
      {showCreate && (
        <CreateUserModal
          onClose={() => setShowCreate(false)}
          onCreated={loadUsers}
        />
      )}
    </DashboardLayout>
  );
};

export default UserManagement;
