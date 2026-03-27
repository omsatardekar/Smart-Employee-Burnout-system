import { useEffect, useState } from 'react';
import { getUsers } from '../../api/hr.api';

const UserTable = ({ filter }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data.data);
  };

  const filteredUsers =
    filter === 'ALL'
      ? users
      : users.filter(u => u.role === filter);

  return (
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
            <th className="p-3">Department</th>
            <th className="p-3">Manager</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map(user => (
            <tr key={user._id} className="border-t hover:bg-gray-50">
              <td className="p-3 font-medium">{user.name}</td>
              <td className="p-3">{user.email}</td>
              <td className="p-3">
                <span className={`px-2 py-1 rounded text-sm font-semibold
                  ${user.role === 'EMPLOYEE'
                    ? 'bg-blue-100 text-blue-700'
                    : user.role === 'MANAGER'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-purple-100 text-purple-700'}`}>
                  {user.role}
                </span>
              </td>
              <td className="p-3">{user.department || '—'}</td>
              <td className="p-3 text-gray-500">
                {user.managerId ? 'Assigned' : 'Not Assigned'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredUsers.length === 0 && (
        <p className="text-center text-gray-500 py-6">
          No users found
        </p>
      )}
    </div>
  );
};

export default UserTable;
