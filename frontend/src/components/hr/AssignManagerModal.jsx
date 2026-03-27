import { useEffect, useState } from 'react';
import { assignManager, getUsers } from '../../api/hr.api';

const AssignManagerModal = ({ employee, onClose, onAssigned }) => {
  const [managers, setManagers] = useState([]);
  const [selectedManager, setSelectedManager] = useState('');

  useEffect(() => {
    const loadManagers = async () => {
      const res = await getUsers();
      setManagers(res.data.data.filter(u => u.role === 'MANAGER'));
    };
    loadManagers();
  }, []);

  const submitHandler = async () => {
    await assignManager({
      employeeId: employee._id,
      managerId: selectedManager || null
    });
    onAssigned();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
        <h2 className="text-lg font-bold mb-4">
          Assign Manager
        </h2>

        <p className="text-sm mb-2">
          Employee: <strong>{employee.name}</strong>
        </p>

        <select
          className="w-full border px-3 py-2 rounded mb-4"
          value={selectedManager}
          onChange={e => setSelectedManager(e.target.value)}
        >
          <option value="">— No Manager —</option>
          {managers.map(m => (
            <option key={m._id} value={m._id}>
              {m.name}
            </option>
          ))}
        </select>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={submitHandler}
            className="px-4 py-2 bg-primary text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignManagerModal;
