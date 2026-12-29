
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login/Login';
import EmployeeDashboard from './components/EmployeeDashboard/employeeDashboard';
import HRDashboard from './components/HRDashboard.jsx/hrDashboard';
import ManagerDashboard from './pages/ManagerDashboard/ManagerDashboard';

import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/authContext';

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {/* Login Page */}
        <Route path="/" element={<Login />} />

        {/* Employee Dashboard */}
        <Route
          element={
            <ProtectedRoute
              user={user}
              allowedRoles={["Employee"]}
            />
          }
        >
          <Route
            path="/employee-dashboard"
            element={<EmployeeDashboard />}
          />
        </Route>

        {/* HR Dashboard */}
        <Route
          element={
            <ProtectedRoute
              user={user}
              allowedRoles={["HR"]}
            />
          }
        >
          <Route
            path="/hr-dashboard"
            element={<HRDashboard />}
          />
        </Route>

        {/* Manager Dashboard */}
        <Route
          element={
            <ProtectedRoute
              user={user}
              allowedRoles={["Manager"]}
            />
          }
        >
          <Route
            path="/manager-dashboard"
            element={<ManagerDashboard />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
