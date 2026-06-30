import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFound = () => {
  return (
    <>
      <Navbar />
      <div className="auth-page" style={{ minHeight: 'calc(100vh - 100px)' }}>
        <div className="auth-card text-center d-flex flex-column align-center justify-center p-48" style={{ maxWidth: '500px' }}>
          <h1 className="font-serif-custom text-burgundy" style={{ fontSize: '5.5rem', fontWeight: '300', lineHeight: 1, marginBottom: '16px' }}>404</h1>
          <h2 className="font-serif-custom mb-16" style={{ letterSpacing: '0.05em', color: 'var(--gold)' }}>ERROR</h2>
          <p className="text-muted mb-32">
            La página que estás buscando no se encuentra en nuestra bodega. Puede haber sido trasladada o no existir.
          </p>
          <Link to="/home" className="btn-primary w-auto ph-32" style={{ display: 'inline-block' }}>
            Volver
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NotFound;
