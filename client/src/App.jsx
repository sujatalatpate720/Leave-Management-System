import { BrowserRouter, Routes ,Route } from 'react-router-dom'

import Login from './pages/Login/Login'
import EmployeeDashboard from './components/EmployeeDashboard/employeeDashboard'
import HRDashboard from './components/HRDashboard.jsx/hrDashboard'
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/authContext';

function App(){
   const {user} = useAuth();
  return(
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route element={
          <ProtectedRoute
          user={user}
          allowedRoles={["Employee"]}
          />
        }>
          <Route
          path='/employee-dashboard'
          element={<EmployeeDashboard />}
          />
            </Route>
          <Route element={
            <ProtectedRoute
            user={user}
            allowedRoles={["HR"]}
            />
          }><Route path='hr-dashboard'
          element={<HRDashboard />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )

}


export default App