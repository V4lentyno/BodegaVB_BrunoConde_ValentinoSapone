# BodegaVB - Vinos de Autor 

BodegaVB es una aplicación web premium diseñada para los amantes del vino y coleccionistas. La plataforma permite explorar una selección exclusiva de vinos de autor, gestionar un carrito de compras interactivo (con persistencia local y sincronización con API), realizar pedidos de compra mediante checkout y gestionar el perfil de usuario e historial de cava personal.

---

## Características Principales

- **Catálogo de Vinos**: Filtros dinámicos por líneas (Joven Premium, Reserva, Gran Reserva, Edición Especial, Espumosos & Dulces) con información de variedades, stock y precios.
- **Carrito de Cava**: Gestión reactiva de cantidades respetando el límite de stock de la bodega con persistencia local (`localStorage`) y sincronización automática en la API de la cuenta del usuario.
- **Autenticación Completa**: Registro y login de usuarios con soporte para cargar foto de perfil (compresión en cliente) y control de rutas protegidas.
- **Checkout e Historial de Pedidos**: Proceso de compra con validación de datos de envío y un historial de cava personalizado para consultar consumos previos.
- **Ubicación Interactiva**: Integración de un mapa interactivo utilizando **Leaflet** y OpenStreetMap para localizar la sede física de BodegaVB.
- **Resolución Inteligente de Recursos**: Sistema de contingencia automático (`onError`) que recupera imágenes locales del catálogo si ocurre una falla de conexión o enlace en la base de datos de la API.

---

## Tecnologías Utilizadas

- **Núcleo**: [React 19](https://react.dev/) + [Vite 8](https://vite.dev/) (Entorno de desarrollo ultra rápido).
- **Enrutamiento**: [React Router v7](https://reactrouter.com/) (Control dinámico de rutas públicas y privadas).
- **Estilos**: Vanilla CSS moderno con variables personalizadas (sin librerías como TailwindCSS o Bootstrap para máxima ligereza y control estético).
- **Formularios**: [React Hook Form](https://react-hook-form.com/) (Validaciones ágiles de inputs).
- **Mapas**: [Leaflet](https://leafletjs.com/) (Mapa interactivo de ubicación).
- **Servicios de Backend**: Integración con API REST alojada en Render (endpoints de usuarios, productos, carrito y compras).

---

## Estructura del Proyecto

```text
├── imgs/                # Recursos de imagen locales (botellas, logos)
├── src/
│   ├── components/      # Componentes reutilizables (Navbar, WineCard, Map, etc.)
│   ├── context/         # Contextos globales de estado (CartContext, UserContext)
│   ├── data/            # Datos estáticos locales (wines.js)
│   ├── pages/           # Vistas principales (Home, Login, Register, Cart, Profile, Checkout)
│   ├── services/        # Cliente de API e integraciones (api.js)
│   ├── main.jsx         # Punto de entrada de React y enrutador
│   └── styles/          # Directorio de estilos (global.css)
├── package.json         # Dependencias y scripts de ejecución
├── vercel.json          # Configuración de redirección para Vercel (SPA Router)
└── vite.config.js       # Configuración de Vite
```

---

## Guía de Instalación Local

Sigue estos pasos para levantar el entorno de desarrollo localmente:

### 1. Clonar el repositorio y acceder al directorio
```bash
cd "OB 2 BodegaVB_Valentino_Sapone_Bruno_Conde"
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Correr el servidor de desarrollo
```bash
npm run dev
```
La aplicación estará disponible de inmediato en tu navegador en `http://localhost:5173/`.

### 4. Compilar para producción
Para compilar y optimizar la aplicación de cara al despliegue:
```bash
npm run build
```
Esto generará los archivos finales en la carpeta `dist/`.

---

## API Endpoints Utilizados

La aplicación interactúa con la URL base `https://creacionaplicaciones.onrender.com` usando la key del proyecto `bodegavb`:

- **Autenticación**:
  - `POST /auth/register` (Registro de usuarios)
  - `POST /auth/login` (Inicio de sesión)
  - `GET /api/usuarios/me` (Obtención de perfil)
  - `PUT /api/usuarios/me` (Modificar datos de perfil)
- **Catálogo**:
  - `GET /api/productos` (Carga de productos del servidor)
  - `POST /api/productos` (Poblado/Semillado dinámico de vinos locales)
- **Carrito**:
  - `GET /api/carrito` (Obtención de carrito en la nube)
  - `PUT /api/carrito` (Sincronización del carrito local)
  - `DELETE /api/carrito` (Vaciar carrito)
- **Compras**:
  - `POST /api/compras` (Registro de transacciones)
  - `GET /api/compras` (Historial de compras del usuario)
