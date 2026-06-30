import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useUser } from '../context/UserContext';
import Footer from '../components/Footer';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [apiError, setApiError] = useState(null);
  const { register, handleSubmit, formState: { errors, isValid } } = useForm({
    mode: 'onChange'
  });

  const onSubmit = async (data) => {
    setApiError(null);
    const result = await login(data.email, data.password);
    if (result.success) {
      navigate('/home');
    } else {
      setApiError(result.message || 'Error al iniciar sesión. Inténtalo de nuevo.');
    }
  };

  return (
    <>
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">Bienvenido</h1>
            <p className="auth-subtitle">Ingresa a tu bodega personal</p>
          </div>

          {apiError && (
            <div className="text-red font-0-9rem mb-16 text-center border-1 p-12" style={{ borderColor: '#ff4d4f', backgroundColor: 'rgba(255, 77, 79, 0.1)', borderRadius: 'var(--radius-sm)' }}>
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="text-left">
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
              {errors.email && <span className="error-message">{errors.email.message}</span>}
            </div>

            <div className="auth-form-group mb-32">
              <label className="auth-label">Contraseña</label>
              <input
                type="password"
                placeholder="••••••••"
                className="auth-input"
                {...register("password", {
                  required: "La contraseña es obligatoria"
                })}
              />
              {errors.password && <span className="error-message">{errors.password.message}</span>}
            </div>

            <button type="submit" className={`btn-primary ${!isValid ? 'btn-disabled' : ''}`} disabled={!isValid}>
              Iniciar sesión
            </button>
          </form>

          <div className="auth-footer">
            <span className="text-muted">¿No tienes una cuenta? </span>
            <Link to="/registro" className="auth-footer-link">Regístrate</Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
