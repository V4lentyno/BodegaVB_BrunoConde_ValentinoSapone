import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import logo from '../../imgs/logoBodegaVb.png';

const Navbar = () => {
  const { totalItems } = useCart();
  const { currentUser } = useUser();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/home" className="navbar-logo" onClick={closeMobileMenu}>
          <img src={logo} alt="Bodega VB" className="navbar-logo-img" />
        </Link>
      </div>

      <div className="hamburger-menu" onClick={toggleMobileMenu}>
        <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
        <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
        <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
      </div>

      <div className={`navbar-menu-container ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="navbar-links">
          <Link 
            to="/home#vinos" 
            className="navbar-link"
            onClick={(e) => {
              closeMobileMenu();
              if (window.location.pathname === '/home') {
                e.preventDefault();
                document.getElementById('vinos')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Nuestros Vinos
          </Link>
          <Link 
            to="/home#mapa" 
            className="navbar-link"
            onClick={(e) => {
              closeMobileMenu();
              if (window.location.pathname === '/home') {
                e.preventDefault();
                document.getElementById('mapa')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Mapa
          </Link>
        </div>

        <div className="navbar-icons">
          <Link 
            to="/perfil" 
            className="navbar-profile-link"
            onClick={closeMobileMenu}
          >
            <div className="navbar-avatar" style={{ 
              backgroundImage: currentUser?.image ? `url(${currentUser.image})` : 'none'
            }}>
              {!currentUser?.image && <span className="font-1rem">👤</span>}
            </div>
            <span className="font-500">{currentUser ? currentUser.name.split(' ')[0] : 'Invitado'}</span>
          </Link>
          
          <Link to="/carrito" className="cart-icon-container" onClick={closeMobileMenu}>
            <span className="navbar-cart-text">Carrito</span>
            {totalItems > 0 && (
              <span className="cart-badge">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

