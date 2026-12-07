import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { ContextAPIData } from "./ContextData";

const UserProtectedRoute = () => {
  const { currentUser, loading } = useContext(ContextAPIData);

  if (loading) return null;
  if (!currentUser?.user) return <Navigate to="/login" replace />;
  if (currentUser.role !== "user") return <Navigate to="/admin/dashboard" replace />;

  return <Outlet />;
};

export default UserProtectedRoute;