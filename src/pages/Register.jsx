import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useUser } from '../context/UserContext';
import Footer from '../components/Footer';

const Register = () => {
  const navigate = useNavigate();
  const { register: registerUser } = useUser();
  const [apiError, setApiError] = useState(null);
  const [image, setImage] = useState(null);
  const { register, handleSubmit, formState: { errors, isValid } } = useForm({
    mode: 'onChange'
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 150;
          const MAX_HEIGHT = 150;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Convert to compressed jpeg to keep the payload size small
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          setImage(dataUrl);
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    setApiError(null);
    const result = await registerUser({ ...data, image });
    if (result.success) {
      navigate('/home');
    } else {
      setApiError(result.message || 'Error al registrarse. Inténtalo de nuevo.');
    }
  };

  return (
    <>
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">Crear Cuenta</h1>
            <p className="auth-subtitle">
              Únete a nuestra exclusiva comunidad de selección.
            </p>
          </div>

          {apiError && (
            <div className="text-red font-0-9rem mb-16 text-center border-1 p-12" style={{ borderColor: '#ff4d4f', backgroundColor: 'rgba(255, 77, 79, 0.1)', borderRadius: 'var(--radius-sm)' }}>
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
                  required: "Nombre y Apellido Obligatorios" 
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
              <label className="auth-label">Foto de Perfil (Opcional)</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={handleImageChange}
                className="auth-input p-8"
              />
            </div>

            <div className="auth-form-group mb-32">
              <label className="auth-label">Contraseña</label>
              <input 
                type="password" 
                placeholder="Mínimo 8 caracteres"
                className="auth-input"
                {...register("password", { 
                  required: "La contraseña es obligatoria",
                  minLength: {
                    value: 8,
                    message: "La contraseña debe tener al menos 8 caracteres"
                  }
                })}
              />
              {errors.password && <span className="error-message text-left">{errors.password.message}</span>}
            </div>

            <button type="submit" className={`btn-primary ${!isValid ? 'btn-disabled' : ''}`} disabled={!isValid}>
              Registrarse
            </button>
          </form>

          <div className="auth-footer">
            <span className="text-muted">¿Ya eres miembro? </span>
            <Link to="/login" className="auth-footer-link">Inicia Sesión</Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Register;
