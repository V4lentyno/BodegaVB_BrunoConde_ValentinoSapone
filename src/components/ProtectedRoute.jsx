import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const ProtectedRoute = () => {
  const { currentUser, loading } = useUser();

  if (loading) {
    return (
      <div className="d-flex align-center justify-center" style={{ height: '100vh', backgroundColor: 'var(--background)', color: 'var(--text-main)' }}>
        <div className="font-serif-custom" style={{ fontSize: '1.5rem', letterSpacing: '0.1em' }}>Cargando Bodega...</div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
