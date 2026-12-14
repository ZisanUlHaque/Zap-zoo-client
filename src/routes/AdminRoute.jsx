import React from "react";
import useAuth from "../hooks/useAuth";
import useRole from "../hooks/useRole";
import Forbidden from "../components/Forbidden";

const AdminRoute = ({children}) => {
  const {  loading } = useAuth();
  const { role, roleLoading } = useRole();

  if (loading || roleLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="loading loading-infinity loading-xl"></span>
      </div>
    );
  }

  if (role !== 'admin') {
    return <Forbidden></Forbidden>
  }

  return children;
};

export default AdminRoute;
