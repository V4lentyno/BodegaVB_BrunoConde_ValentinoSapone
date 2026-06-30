import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import Footer from '../components/Footer';
import { api } from '../services/api';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const { currentUser } = useUser();
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState(null);
  const { register, handleSubmit, formState: { errors, isValid } } = useForm({
    mode: 'onChange',
    defaultValues: {
      name: currentUser?.name || '',
      email: currentUser?.email || '',
      address: '',
      phone: ''
    }
  });

  const onSubmit = async (data) => {
    try {
      setApiError(null);
      const purchaseData = {
        items: cart.map(item => ({
          productoId: item.id,
          cantidad: item.quantity,
          data: {
            name: item.name,
            price: item.price,
            image: item.image,
            line: item.line
          }
        })),
        total: totalPrice + 150,
        datosCheckout: {
          nombre: data.name,
          email: data.email,
          direccion: data.address,
          telefono: data.phone
        },
        data: {
          date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
          status: 'Procesando'
        }
      };

      await api.purchases.createPurchase(purchaseData);
      await clearCart();
      setIsSuccess(true);
    } catch (err) {
      setApiError(err.message || 'Error al procesar la compra. Inténtalo de nuevo.');
    }
  };

  if (isSuccess) {
    return (
      <>
        <Navbar />
        <div className="auth-page">
          <div className="success-card">
            <h1 className="auth-title font-serif-custom">
              ¡Compra Finalizada con Éxito!
            </h1>
            <p className="auth-subtitle mb-32">
              Tu bodega personal pronto recibirá estas exclusivas selecciones. 
              Mantente atento a tu correo electrónico para detalles del envío.
            </p>
            <Link to="/home" className="btn-primary w-auto">
              Volver al Catálogo
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container page-container">
        <h1 className="page-title">Confirmación de Compra</h1>

        <div className="cart-layout">
          {/* Formulario */}
          <div className="cart-items-section p-32 border-1 overflow-hidden" style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-soft)' }}>
            <h2 className="font-serif-custom mb-24">Datos Personales y Envío</h2>
            
            {apiError && (
              <div className="text-red font-0-9rem mb-24 text-center border-1 p-12" style={{ borderColor: '#ff4d4f', backgroundColor: 'rgba(255, 77, 79, 0.1)', borderRadius: 'var(--radius-sm)' }}>
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="auth-form-group">
                <label className="auth-label">Nombre y Apellido</label>
                <input 
                  type="text" 
                  placeholder="Nombre y Apellido"
                  className="auth-input"
                  {...register("name", { 
                    required: "El nombre es obligatorio" 
                  })}
                />
                {errors.name && <span className="error-message text-left">{errors.name.message}</span>}
              </div>

              <div className="auth-form-group">
                <label className="auth-label">Email</label>
                <input 
                  type="email" 
                  placeholder="ejemplo@correo.com"
                  className="auth-input"
                  {...register("email", { 
                    required: "El email es obligatorio",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Formato de correo inválido"
                    }
                  })}
                />
                {errors.email && <span className="error-message text-left">{errors.email.message}</span>}
              </div>

              <div className="auth-form-group">
                <label className="auth-label">Dirección de Envío</label>
                <input 
                  type="text" 
                  placeholder="Calle, Número, Ciudad"
                  className="auth-input"
                  {...register("address", { 
                    required: "La dirección de envío es obligatoria" 
                  })}
                />
                {errors.address && <span className="error-message text-left">{errors.address.message}</span>}
              </div>

              <div className="auth-form-group mb-32">
                <label className="auth-label">Teléfono de Contacto</label>
                <input 
                  type="tel" 
                  placeholder="Ej: 099123456"
                  className="auth-input"
                  {...register("phone", { 
                    required: "El teléfono es obligatorio",
                    pattern: {
                      value: /^[0-9\s+-]{8,15}$/,
                      message: "Número de teléfono inválido"
                    }
                  })}
                />
                {errors.phone && <span className="error-message text-left">{errors.phone.message}</span>}
              </div>

              <button type="submit" className={`btn-primary font-1rem ${!isValid ? 'btn-disabled' : ''}`} disabled={!isValid}>
                Confirmar y Pagar
              </button>
            </form>
          </div>

          {/* Resumen Lateral */}
          <div className="cart-summary-section">
            <div className="p-32 border-1" style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
              <h3 className="font-serif-custom mb-16" style={{ color: 'var(--burgundy)' }}>Tu Orden</h3>
              <div className="d-flex flex-column gap-16 mb-24">
                {cart.map(item => (
                  <div key={item.id} className="summary-row mb-0">
                    <span>{item.quantity}x {item.name}</span>
                    <span className="font-600">${(item.price * item.quantity).toLocaleString('es-ES')}</span>
                  </div>
                ))}
              </div>
              <div className="summary-total mb-0">
                <span>Total a Pagar</span>
                <span style={{ color: 'var(--burgundy)' }}>${(totalPrice + 150).toLocaleString('es-ES')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
