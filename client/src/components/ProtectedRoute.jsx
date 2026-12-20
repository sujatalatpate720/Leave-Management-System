
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ user, allowedRoles }) {

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const hasAccess = allowedRoles.some(role =>
    user.roles?.includes(role)
  );

  if (!hasAccess) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
