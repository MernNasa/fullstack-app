import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom';
import Loading from '../loading/Loading';

const AuthRoute = ({children}) => {
 const [permission, setPermission] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const token = JSON.parse(localStorage.getItem("JWT_TOKEN"))

    if (!token) {
      setPermission(false);
      return () => controller.abort();
    }

    const verifyToken = async () => {
      try {
        const { data } = await axios.get(`https://fullstack-app-3kh5.vercel.app/v1/verify`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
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

  return permission ? <Navigate to="/dashboard" />:children;
}

export default AuthRoute