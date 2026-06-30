# API Endpoints

## GET /
**Summary**: Redirige a Swagger UI

## GET /health
**Summary**: Healthcheck

## POST /auth/register
**Summary**: Registrar usuario dentro del proyecto indicado por x-project-key
**Body**: Has body

## POST /auth/login
**Summary**: Iniciar sesión dentro del proyecto indicado por x-project-key
**Body**: Has body

## GET /api/usuarios/me
**Summary**: Obtener perfil del usuario logueado

## PUT /api/usuarios/me
**Summary**: Actualizar datos libres del perfil del usuario logueado
**Body**: Has body

## GET /api/productos
**Summary**: Listar productos/servicios del proyecto
**Parameters**:
- page (query): integer
- limit (query): integer
- search (query): string

## POST /api/productos
**Summary**: Crear producto/servicio con body libre
**Body**: Has body

## GET /api/productos/{id}
**Summary**: Obtener producto/servicio por id
**Parameters**:
- id (path): string

## PUT /api/productos/{id}
**Summary**: Actualizar producto/servicio. Reemplaza data completa.
**Parameters**:
- id (path): string
**Body**: Has body

## DELETE /api/productos/{id}
**Summary**: Eliminar producto/servicio
**Parameters**:
- id (path): string

## GET /api/carrito
**Summary**: Obtener carrito del usuario logueado

## PUT /api/carrito
**Summary**: Guardar/reemplazar carrito completo del usuario logueado
**Body**: Has body

## DELETE /api/carrito
**Summary**: Vaciar carrito del usuario logueado

## GET /api/compras
**Summary**: Listar compras del usuario logueado

## POST /api/compras
**Summary**: Realizar compra / checkout
**Body**: Has body

## GET /api/compras/{id}
**Summary**: Obtener detalle de una compra
**Parameters**:
- id (path): string

