import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import Loading from "../loading/Loading";
import axiosInstance from "../api/axiosinstance";

const ProtectedRoute = ({ children }) => {
  const [permission, setPermission] = useState(null);

  useEffect(() => {
    const controller = new AbortController();


    const verifyToken = async () => {
      try {
        const { data } = await axiosInstance.get(`/verify`, {
          signal: controller.signal,
        });
        setPermission(Boolean(data?.status));
      } catch (error) {
        if (!axios.isCancel(error)) {
          setPermission(false);
        }
      }
    };

    verifyToken();

    return () => controller.abort();
  }, []);

  if (permission === null) {
    return <Loading />;
  }

  return permission ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;