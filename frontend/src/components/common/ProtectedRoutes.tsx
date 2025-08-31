import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../../hooks/hooks";

type Role = "admin" | "user" | "owner";

const ProtectedRoute = ({ allowedRoles }:{allowedRoles:Role[]}) => {
    const {authUser,role}=useAppSelector((state)=>state.auth)

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role as Role)) {
    if (role === "admin") return <Navigate to="/admin/dashboard" replace />;
    if (role === "user") return <Navigate to="/dashboard" replace />;
    if (role === "owner")
      return <Navigate to="/store-owner/dashboard" replace />;
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;
