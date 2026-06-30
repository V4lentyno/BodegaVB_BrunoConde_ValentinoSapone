import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Footer from '../components/Footer';
import HistorialCava from '../components/HistorialCava';
import { api } from '../services/api';

const Profile = () => {
  const navigate = useNavigate();
  const { currentUser, logout, updateUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: currentUser?.name || '',
    image: currentUser?.image || ''
  });
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!currentUser) return;
      try {
        setLoadingOrders(true);
        const apiPurchasesRes = await api.purchases.getPurchases();
        const apiPurchases = Array.isArray(apiPurchasesRes) ? apiPurchasesRes : (apiPurchasesRes?.items || []);
        const formattedOrders = apiPurchases.map(purchase => {
          const date = purchase.data?.date || new Date(purchase.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
          const status = purchase.estado || purchase.data?.status || 'Procesando';
          
          const items = purchase.items.map(item => {
            const name = item.data?.name || item.data?.nombre || 'Producto';
            const price = Number(item.data?.price || item.data?.precio || 0);
            const qty = item.cantidad || 1;
            return {
              name,
              qty,
              sum: price * qty
            };
          });

          return {
            id: purchase.id,
            date,
            total: purchase.total,
            status,
            items
          };
        });
        setOrders(formattedOrders);
      } catch (err) {
        console.error('Error al obtener compras de la API:', err);
      } finally {
        setLoadingOrders(false);
      }
    };
    fetchOrders();
  }, [currentUser]);

  if (!currentUser) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const result = await updateUser(editForm);
    if (result.success) {
      setIsEditing(false);
    } else {
      alert(result.message || 'Error al actualizar el perfil');
    }
  };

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
          setEditForm(prev => ({ ...prev, image: dataUrl }));
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : '??';
  };

  return (
    <>
      <Navbar />
      <div className="container page-container">
        
        {/* Perfil header */}
        <div className="profile-header pos-relative">
          <div className="d-flex align-center gap-32 flex-1">
            <div className="profile-avatar profile-avatar-lg" style={{ 
              backgroundImage: currentUser.image ? `url(${currentUser.image})` : 'none',
            }}>
              {!currentUser.image && getInitials(currentUser.name)}
            </div>
            
            {!isEditing ? (
              <div className="profile-info">
                <h1>{currentUser.name}</h1>
                <p>{currentUser.email}</p>
                <p className="member-since">Miembro desde: {currentUser.memberSince}</p>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="edit-profile-link"
                >
                  Editar Perfil
                </button>
              </div>
            ) : (
              <form onSubmit={handleUpdate} className="flex-1">
                <div className="mb-16">
                  <label className="auth-label">Nombre y Apellido</label>
                  <input 
                    type="text" 
                    className="auth-input"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-16">
                  <label className="auth-label">Foto de Perfil</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageChange}
                    className="auth-input p-8"
                  />
                </div>
                <div className="d-flex gap-12">
                  <button type="submit" className="btn-primary w-auto ph-24 pv-8">Guardar</button>
                  <button type="button" onClick={() => setIsEditing(false)} className="btn-gold w-auto">Cancelar</button>
                </div>
              </form>
            )}
          </div>

          {!isEditing && (
            <button 
              className="btn-primary btn-danger align-start" 
              onClick={handleLogout}
            >
              Cerrar Sesión
            </button>
          )}
        </div>

        {/* Historial de Compras */}
        {loadingOrders ? (
          <div className="font-serif-custom pv-24 text-muted" style={{ fontSize: '1.1rem' }}>Cargando tu historial de cava...</div>
        ) : (
          <HistorialCava orders={orders} />
        )}

      </div>
      <Footer />
    </>
  );
};

export default Profile;
