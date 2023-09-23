// ProtectedRoute.js
import { bool, node } from 'prop-types';
import React from 'react';
import { Navigate } from 'react-router-dom';

ProtectedRoute.propTypes = {
  isAuthenticated: bool,
  children: node
};


export function ProtectedRoute({ isAuthenticated, children }) {
  
  return isAuthenticated ? children : <Navigate to="/login" />;
}
