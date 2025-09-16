import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Spinner = () => (
  <div className="flex h-screen items-center justify-center bg-gray-100">
    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading || user === undefined || !user?.role) {
    return <Spinner />;
  }
  console.log("ProtectedRoute - User:", user);

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const normalizedRole = user.role.toLowerCase();
  const isAllowed = allowedRoles?.map((r) => r.toLowerCase()).includes(normalizedRole);

  if (allowedRoles && !isAllowed) {
    return <Navigate to="/unauthorize" replace />;
  }

  return children;
};

export default ProtectedRoute;