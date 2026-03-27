const UserFilter = ({ filter, setFilter }) => {
  return (
    <select
      className="border px-3 py-2 rounded"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    >
      <option value="ALL">All Users</option>
      <option value="EMPLOYEE">Employees</option>
      <option value="MANAGER">Managers</option>
      <option value="HR">HR</option>
    </select>
  );
};

export default UserFilter;
