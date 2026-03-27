import DashboardLayout from '../../components/dashboard/DashboardLayout';

const Dashboard = () => {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold">Manager Dashboard</h1>
      <p className="text-gray-600 mt-2">
        Monitor team performance and burnout risks.
      </p>
    </DashboardLayout>
  );
};

export default Dashboard;
