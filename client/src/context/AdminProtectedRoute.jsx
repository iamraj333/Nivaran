import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { ContextAPIData } from "./ContextData";

const AdminProtectedRoute = () => {
  const { currentUser, loading } = useContext(ContextAPIData);

  if (loading) return null;
  if (!currentUser?.user) return <Navigate to="/admin/login" replace />;
  if (currentUser.role !== "admin") return <Navigate to="/user/dashboard" replace />;

  return <Outlet />;
};

export default AdminProtectedRoute;