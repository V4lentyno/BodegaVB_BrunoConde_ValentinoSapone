import React from 'react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { wines as localWines } from '../data/wines';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  const handleImageError = (e, name) => {
    const localMatch = localWines.find(w => w.name.toLowerCase() === name.toLowerCase());
    if (localMatch && e.target.src !== localMatch.image) {
      e.target.src = localMatch.image;
    }
  };

  return (
    <>
      <Navbar />
      <div className="container page-container">
        <h1 className="page-title">Tu Selección</h1>

        {cart.length === 0 ? (
          <div className="empty-state">
            <h2 className="mt-24 text-muted">Tu cava está vacía</h2>
            <Link to="/home" className="btn-primary w-auto mt-32" style={{ display: 'inline-block' }}>
              Descubrir Vinos
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-section">
              {cart.map(item => (
                <div key={item.id} className="cart-item-card">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="cart-item-image" 
                    onError={(e) => handleImageError(e, item.name)}
                  />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p className="font-600 mt-8">${item.price.toLocaleString('es-ES')}</p>
                  </div>

                  <div className="d-flex align-center gap-16">
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span className="font-600" style={{ padding: '0 12px' }}>{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="btn-danger"
                      style={{ padding: '6px 12px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary-section">
              <div className="cart-summary-card">
                <h2 className="font-serif-custom mb-24 text-burgundy">Resumen</h2>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${totalPrice.toLocaleString('es-ES')}</span>
                </div>
                <div className="summary-row mb-24">
                  <span>Envío (Cava a domicilio)</span>
                  <span>$150</span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span className="text-burgundy">${(totalPrice + 150).toLocaleString('es-ES')}</span>
                </div>

                <Link to="/checkout" className="btn-primary">
                  Finalizar Compra
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Cart;
