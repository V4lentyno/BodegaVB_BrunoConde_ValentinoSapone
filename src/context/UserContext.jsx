import React, { createContext, useState, useContext, useEffect } from 'react';
import { api } from '../services/api';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      const token = localStorage.getItem('bodega_token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await api.auth.getMe();
        const user = response.user;
        setCurrentUser({
          id: user.id,
          email: user.email,
          name: user.data?.name || user.email,
          image: user.data?.image || null,
          memberSince: user.data?.memberSince || 'N/A',
          ...user.data
        });
      } catch (err) {
        console.error('Error al verificar sesión:', err);
        localStorage.removeItem('bodega_token');
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkToken();
  }, []);

  const register = async (userData) => {
    try {
      const memberSince = new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
      const response = await api.auth.register(userData.email, userData.password, {
        name: userData.name,
        image: userData.image || null,
        memberSince
      });
      
      // La API devuelve { user, token }
      localStorage.setItem('bodega_token', response.token);
      const user = response.user;
      setCurrentUser({
        id: user.id,
        email: user.email,
        name: user.data?.name || user.email,
        image: user.data?.image || null,
        memberSince: user.data?.memberSince || memberSince,
        ...user.data
      });
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const login = async (email, password) => {
    try {
      const response = await api.auth.login(email, password);
      // La API devuelve { user, token }
      localStorage.setItem('bodega_token', response.token);
      const user = response.user;
      setCurrentUser({
        id: user.id,
        email: user.email,
        name: user.data?.name || user.email,
        image: user.data?.image || null,
        memberSince: user.data?.memberSince || 'N/A',
        ...user.data
      });
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('bodega_token');
    setCurrentUser(null);
  };

  const updateUser = async (newData) => {
    if (!currentUser) return { success: false };
    try {
      const payload = {
        name: newData.name,
        image: newData.image || currentUser.image,
        memberSince: currentUser.memberSince
      };

      if (newData.password) {
        payload.password = newData.password;
      }

      await api.auth.updateMe(payload);

      setCurrentUser(prev => ({
        ...prev,
        name: payload.name,
        image: payload.image
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  return (
    <UserContext.Provider value={{ currentUser, loading, register, login, logout, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);

