import React from 'react';
import { Navigate } from 'react-router-dom';

function ClientProtectedRoute({ children }) {
  const token = localStorage.getItem('clientToken');
  if (!token) {
    return <Navigate to="/cliente/login" />;
  }
  return children;
}

export default ClientProtectedRoute;
