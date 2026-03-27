import { BrowserRouter, Routes, Route } from 'react-router-dom';

/* ---------- PUBLIC ---------- */
import Home from './pages/public/Home';
import Login from './pages/auth/Login';

import Features from './components/public/Features';
import About from './components/public/About';
import Contact from './components/public/Contact';


/* ---------- DASHBOARD ROOTS ---------- */
import EmployeeDashboard from './pages/dashboard/EmployeeDashboard';
import ManagerDashboard from './pages/dashboard/ManagerDashboard';
import HRDashboard from './pages/dashboard/HRDashboard';
import Profile from './pages/dashboard/Profile';


/* ---------- HR PAGES ---------- */
import UserManagement from './pages/dashboard/hr/UserManagement';
import AssignManagers from './pages/dashboard/hr/AssignManagers';
import BurnoutAnalytics from './pages/dashboard/hr/BurnoutAnalytics';
import Alerts from './pages/dashboard/hr/Alerts';
import ThresholdSettings from './pages/dashboard/hr/ThresholdSettings';
import Feedbacks from './pages/dashboard/hr/Feedbacks';
import HRCharts from './pages/dashboard/hr/HRCharts';

/* ---------- MANAGER PAGES ---------- */
import ManagerPerformance from './pages/dashboard/manager/Performance';
import ManagerBurnout from './pages/dashboard/manager/Burnout';
import ManagerWorkLogs from './pages/dashboard/manager/WorkLogs';
import ManagerFeedback from './pages/dashboard/manager/Feedback';

/* ---------- EMPLOYEE PAGES ---------- */
import EmployeeWorkLogs from './pages/dashboard/employee/WorkLogs';
import EmployeePerformance from './pages/dashboard/employee/Performance';
import EmployeeBurnout from './pages/dashboard/employee/Burnout';
import EmployeeFeedback from './pages/dashboard/employee/Feedback';

/* ---------- AUTH ---------- */
import ProtectedRoute from './routes/ProtectedRoute';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}
         <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />

  <Route path="/features" element={<Features />} />
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
        {/* EMPLOYEE */}
        <Route
          path="/dashboard/employee"
          element={
            <ProtectedRoute allowedRoles={['EMPLOYEE']}>
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/employee/worklogs"
          element={
            <ProtectedRoute allowedRoles={['EMPLOYEE']}>
              <EmployeeWorkLogs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/employee/performance"
          element={
            <ProtectedRoute allowedRoles={['EMPLOYEE']}>
              <EmployeePerformance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/employee/burnout"
          element={
            <ProtectedRoute allowedRoles={['EMPLOYEE']}>
              <EmployeeBurnout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/employee/feedback"
          element={
            <ProtectedRoute allowedRoles={['EMPLOYEE']}>
              <EmployeeFeedback />
            </ProtectedRoute>
          }
        />

        {/* MANAGER (TEAM) */}
        <Route
          path="/dashboard/manager"
          element={
            <ProtectedRoute allowedRoles={['MANAGER']}>
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/manager/performance"
          element={
            <ProtectedRoute allowedRoles={['MANAGER']}>
              <ManagerPerformance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/manager/burnout"
          element={
            <ProtectedRoute allowedRoles={['MANAGER']}>
              <ManagerBurnout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/manager/worklogs"
          element={
            <ProtectedRoute allowedRoles={['MANAGER']}>
              <ManagerWorkLogs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/manager/feedback"
          element={
            <ProtectedRoute allowedRoles={['MANAGER']}>
              <ManagerFeedback />
            </ProtectedRoute>
          }
        />

        {/* MANAGER (SELF – reused employee pages) */}
        <Route
          path="/dashboard/manager/my-feedback"
          element={
            <ProtectedRoute allowedRoles={['MANAGER']}>
              <EmployeeFeedback />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/manager/my-burnout"
          element={
            <ProtectedRoute allowedRoles={['MANAGER']}>
              <EmployeeBurnout />
            </ProtectedRoute>
          }
        />

        {/* HR */}
        <Route
          path="/dashboard/hr"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <HRDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/hr/users"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <UserManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/hr/assign"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <AssignManagers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/hr/burnout"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <BurnoutAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/hr/alerts"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <Alerts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/hr/settings"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <ThresholdSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/hr/feedbacks"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <Feedbacks />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/hr/charts"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <HRCharts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/profile"
          element={
            <ProtectedRoute allowedRoles={['EMPLOYEE','MANAGER','HR']}>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
