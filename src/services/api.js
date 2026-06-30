const BASE_URL = 'https://creacionaplicaciones.onrender.com';
const PROJECT_KEY = 'bodegavb';

const fetchAPI = async (endpoint, options = {}) => {
  const token = localStorage.getItem('bodega_token');
  
  const headers = {
    'x-project-key': PROJECT_KEY,
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(options.body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = 'Ha ocurrido un error en el servidor';
    let rawResponseText = '';
    try {
      rawResponseText = await response.text();
      const errorData = JSON.parse(rawResponseText);
      errorMessage = errorData.message || errorData.description || errorData.error || errorMessage;
      
      // Mapear mensajes específicos de la API
      if (errorMessage === 'Email ya registrado en este proyecto') {
        errorMessage = 'Email ya registrado';
      } else if (errorMessage === 'Credenciales inválidas') {
        errorMessage = 'Email o contraseña incorrecta';
      }
    } catch (e) {
      console.error('API Error Response Status:', response.status);
      console.error('API Error Response Text:', rawResponseText || response.statusText);
    }
    throw new Error(errorMessage);
  }

  // Algunas respuestas exitosas pueden no tener contenido (ej. 204 o DELETE)
  if (response.status === 204) {
    return null;
  }

  try {
    return await response.json();
  } catch (e) {
    return null;
  }
};

export const api = {
  // Autenticación
  auth: {
    login: async (email, password) => {
      return fetchAPI('/auth/login', {
        method: 'POST',
        body: { email, password }
      });
    },
    register: async (email, password, data) => {
      return fetchAPI('/auth/register', {
        method: 'POST',
        body: { email, password, data }
      });
    },
    getMe: async () => {
      return fetchAPI('/api/usuarios/me');
    },
    updateMe: async (data) => {
      return fetchAPI('/api/usuarios/me', {
        method: 'PUT',
        body: data
      });
    }
  },

  // Productos
  products: {
    getProducts: async () => {
      return fetchAPI('/api/productos');
    },
    createProduct: async (productData) => {
      return fetchAPI('/api/productos', {
        method: 'POST',
        body: productData
      });
    }
  },

  // Carrito
  cart: {
    getCart: async () => {
      return fetchAPI('/api/carrito');
    },
    saveCart: async (items) => {
      return fetchAPI('/api/carrito', {
        method: 'PUT',
        body: { items }
      });
    },
    clearCart: async () => {
      return fetchAPI('/api/carrito', {
        method: 'DELETE'
      });
    }
  },

  // Compras
  purchases: {
    getPurchases: async () => {
      return fetchAPI('/api/compras');
    },
    createPurchase: async (purchaseData) => {
      return fetchAPI('/api/compras', {
        method: 'POST',
        body: purchaseData
      });
    }
  }
};
