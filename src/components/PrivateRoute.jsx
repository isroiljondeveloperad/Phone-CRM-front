import React from 'react';
import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
  // For demo, always allow access
  // In production, check for real authentication
  return children;
}

export default PrivateRoute;