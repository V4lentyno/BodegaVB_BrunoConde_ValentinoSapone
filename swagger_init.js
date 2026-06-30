
window.onload = function() {
  // Build a system
  var url = window.location.search.match(/url=([^&]+)/);
  if (url && url.length > 1) {
    url = decodeURIComponent(url[1]);
  } else {
    url = window.location.origin;
  }
  var options = {
  "swaggerDoc": {
    "openapi": "3.0.3",
    "info": {
      "title": "API Obligatorio 2 - Creación de Aplicaciones",
      "version": "2.0.0",
      "description": "API para estudiantes de React. Usa x-project-key para separar datos por equipo, JWT para login, productos genéricos, carrito, compras e historial."
    },
    "servers": [
      {
        "url": "/"
      }
    ],
    "components": {
      "securitySchemes": {
        "bearerAuth": {
          "type": "http",
          "scheme": "bearer",
          "bearerFormat": "JWT"
        },
        "projectKey": {
          "type": "apiKey",
          "in": "header",
          "name": "x-project-key",
          "description": "Key del grupo/proyecto. Ejemplo: grupo-01"
        }
      },
      "schemas": {
        "GenericData": {
          "oneOf": [
            {
              "type": "object",
              "additionalProperties": true
            },
            {
              "type": "array",
              "items": {}
            },
            {
              "type": "string"
            },
            {
              "type": "number"
            },
            {
              "type": "boolean"
            }
          ],
          "description": "Cualquier JSON válido. Permite que cada equipo defina su propia estructura."
        },
        "AuthRequest": {
          "type": "object",
          "required": [
            "email",
            "password"
          ],
          "properties": {
            "email": {
              "type": "string",
              "example": "alumno@test.com"
            },
            "password": {
              "type": "string",
              "example": "123456"
            },
            "data": {
              "type": "object",
              "example": {
                "nombre": "Alumno",
                "telefono": "099123456"
              }
            }
          }
        },
        "Usuario": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            },
            "email": {
              "type": "string"
            },
            "projectKey": {
              "type": "string"
            },
            "data": {
              "$ref": "#/components/schemas/GenericData"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          }
        },
        "Producto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            },
            "data": {
              "$ref": "#/components/schemas/GenericData"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          }
        },
        "Carrito": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            },
            "items": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "productoId": {
                    "type": "string"
                  },
                  "cantidad": {
                    "type": "number"
                  },
                  "data": {
                    "$ref": "#/components/schemas/GenericData"
                  }
                }
              }
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          }
        },
        "Compra": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            },
            "items": {
              "type": "array",
              "items": {
                "type": "object"
              }
            },
            "total": {
              "type": "number"
            },
            "datosCheckout": {
              "type": "object"
            },
            "estado": {
              "type": "string"
            },
            "data": {
              "$ref": "#/components/schemas/GenericData"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          }
        }
      }
    },
    "security": [
      {
        "projectKey": []
      }
    ],
    "paths": {
      "/": {
        "get": {
          "summary": "Redirige a Swagger UI",
          "tags": [
            "Misc"
          ],
          "responses": {
            "302": {
              "description": "Redirect a /docs"
            }
          }
        }
      },
      "/health": {
        "get": {
          "summary": "Healthcheck",
          "tags": [
            "Misc"
          ],
          "responses": {
            "200": {
              "description": "API funcionando"
            }
          }
        }
      },
      "/auth/register": {
        "post": {
          "summary": "Registrar usuario dentro del proyecto indicado por x-project-key",
          "tags": [
            "Auth"
          ],
          "security": [
            {
              "projectKey": []
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/AuthRequest"
                },
                "example": {
                  "email": "alumno@test.com",
                  "password": "123456",
                  "data": {
                    "nombre": "Alumno",
                    "telefono": "099123456"
                  }
                }
              }
            }
          },
          "responses": {
            "201": {
              "description": "Usuario creado. Devuelve user y token."
            },
            "400": {
              "description": "Faltan campos"
            },
            "409": {
              "description": "Email ya registrado en este proyecto"
            }
          }
        }
      },
      "/auth/login": {
        "post": {
          "summary": "Iniciar sesión dentro del proyecto indicado por x-project-key",
          "tags": [
            "Auth"
          ],
          "security": [
            {
              "projectKey": []
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/AuthRequest"
                },
                "example": {
                  "email": "alumno@test.com",
                  "password": "123456"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "Login correcto. Devuelve user y token."
            },
            "401": {
              "description": "Credenciales inválidas"
            }
          }
        }
      },
      "/api/usuarios/me": {
        "get": {
          "summary": "Obtener perfil del usuario logueado",
          "tags": [
            "Usuario"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "responses": {
            "200": {
              "description": "OK"
            },
            "401": {
              "description": "No autorizado"
            }
          }
        },
        "put": {
          "summary": "Actualizar datos libres del perfil del usuario logueado",
          "tags": [
            "Usuario"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GenericData"
                },
                "example": {
                  "nombre": "Alumno",
                  "telefono": "099123456",
                  "direccion": "Montevideo"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "Perfil actualizado"
            },
            "401": {
              "description": "No autorizado"
            }
          }
        }
      },
      "/api/productos": {
        "get": {
          "summary": "Listar productos/servicios del proyecto",
          "tags": [
            "Productos"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "parameters": [
            {
              "name": "page",
              "in": "query",
              "schema": {
                "type": "integer",
                "default": 1
              }
            },
            {
              "name": "limit",
              "in": "query",
              "schema": {
                "type": "integer",
                "default": 20
              }
            },
            {
              "name": "search",
              "in": "query",
              "schema": {
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "OK"
            },
            "401": {
              "description": "No autorizado"
            }
          }
        },
        "post": {
          "summary": "Crear producto/servicio con body libre",
          "tags": [
            "Productos"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GenericData"
                },
                "example": {
                  "nombre": "Hamburguesa",
                  "descripcion": "Completa",
                  "precio": 350,
                  "imagen": "https://..."
                }
              }
            }
          },
          "responses": {
            "201": {
              "description": "Creado"
            },
            "400": {
              "description": "Body requerido"
            }
          }
        }
      },
      "/api/productos/{id}": {
        "get": {
          "summary": "Obtener producto/servicio por id",
          "tags": [
            "Productos"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "parameters": [
            {
              "name": "id",
              "in": "path",
              "required": true,
              "schema": {
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "OK"
            },
            "404": {
              "description": "No encontrado"
            }
          }
        },
        "put": {
          "summary": "Actualizar producto/servicio. Reemplaza data completa.",
          "tags": [
            "Productos"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "parameters": [
            {
              "name": "id",
              "in": "path",
              "required": true,
              "schema": {
                "type": "string"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GenericData"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "Actualizado"
            },
            "404": {
              "description": "No encontrado"
            }
          }
        },
        "delete": {
          "summary": "Eliminar producto/servicio",
          "tags": [
            "Productos"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "parameters": [
            {
              "name": "id",
              "in": "path",
              "required": true,
              "schema": {
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "Eliminado"
            },
            "404": {
              "description": "No encontrado"
            }
          }
        }
      },
      "/api/carrito": {
        "get": {
          "summary": "Obtener carrito del usuario logueado",
          "tags": [
            "Carrito"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "responses": {
            "200": {
              "description": "OK"
            }
          }
        },
        "put": {
          "summary": "Guardar/reemplazar carrito completo del usuario logueado",
          "tags": [
            "Carrito"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "type": "object"
                      }
                    }
                  }
                },
                "example": {
                  "items": [
                    {
                      "productoId": "ID_PRODUCTO",
                      "cantidad": 2,
                      "data": {
                        "nombre": "Hamburguesa",
                        "precio": 350
                      }
                    }
                  ]
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "Carrito guardado"
            },
            "400": {
              "description": "items inválido"
            }
          }
        },
        "delete": {
          "summary": "Vaciar carrito del usuario logueado",
          "tags": [
            "Carrito"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "responses": {
            "200": {
              "description": "Carrito vaciado"
            }
          }
        }
      },
      "/api/compras": {
        "get": {
          "summary": "Listar compras del usuario logueado",
          "tags": [
            "Compras"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "responses": {
            "200": {
              "description": "OK"
            }
          }
        },
        "post": {
          "summary": "Realizar compra / checkout",
          "tags": [
            "Compras"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "example": {
                  "items": [
                    {
                      "productoId": "ID_PRODUCTO",
                      "cantidad": 2,
                      "data": {
                        "nombre": "Hamburguesa",
                        "precio": 350
                      }
                    }
                  ],
                  "total": 700,
                  "datosCheckout": {
                    "nombre": "Alumno",
                    "email": "alumno@test.com",
                    "direccion": "Montevideo"
                  },
                  "data": {
                    "comentario": "Sin cebolla"
                  }
                }
              }
            }
          },
          "responses": {
            "201": {
              "description": "Compra realizada"
            },
            "400": {
              "description": "Datos inválidos"
            },
            "500": {
              "description": "Error aleatorio si está activado"
            }
          }
        }
      },
      "/api/compras/{id}": {
        "get": {
          "summary": "Obtener detalle de una compra",
          "tags": [
            "Compras"
          ],
          "security": [
            {
              "projectKey": []
            },
            {
              "bearerAuth": []
            }
          ],
          "parameters": [
            {
              "name": "id",
              "in": "path",
              "required": true,
              "schema": {
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "OK"
            },
            "404": {
              "description": "No encontrada"
            }
          }
        }
      }
    }
  },
  "customOptions": {}
};
  url = options.swaggerUrl || url
  var urls = options.swaggerUrls
  var customOptions = options.customOptions
  var spec1 = options.swaggerDoc
  var swaggerOptions = {
    spec: spec1,
    url: url,
    urls: urls,
    dom_id: '#swagger-ui',
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout"
  }
  for (var attrname in customOptions) {
    swaggerOptions[attrname] = customOptions[attrname];
  }
  var ui = SwaggerUIBundle(swaggerOptions)

  if (customOptions.oauth) {
    ui.initOAuth(customOptions.oauth)
  }

  if (customOptions.preauthorizeApiKey) {
    const key = customOptions.preauthorizeApiKey.authDefinitionKey;
    const value = customOptions.preauthorizeApiKey.apiKeyValue;
    if (!!key && !!value) {
      const pid = setInterval(() => {
        const authorized = ui.preauthorizeApiKey(key, value);
        if(!!authorized) clearInterval(pid);
      }, 500)

    }
  }

  if (customOptions.authAction) {
    ui.authActions.authorize(customOptions.authAction)
  }

  window.ui = ui
}
