# CampusBreak

CampusBreak es una aplicación web para consultar el menú de una cafetería universitaria, agregar productos a un carrito y administrar el catálogo.

## Requisitos

- Node.js y npm

## Instalación y ejecución

Desde la carpeta raíz del proyecto, instala las dependencias y ejecuta el servidor:

```bash
npm install
node server.js
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador. Para detener el servidor, usa `Ctrl+C` en la terminal.

## Secciones de la aplicación

- **Inicio** (`/index.html`): página principal.
- **Menú** (`/menu.html`): catálogo de productos.
- **Carrito** (`/carrito.html`): productos agregados y opciones de pago de demostración. El carrito se guarda en `localStorage` del navegador.
- **Pedidos** (`/pedidos.html`): ejemplos de pedidos y sus detalles.
- **Administrar** (`/administrar.html`): búsqueda, registro, edición y eliminación de productos.
- **Iniciar sesión** y **Registrarse** (`/inicioSesion.html` y `/registrarse.html`): formularios de demostración.

## API de productos

El servidor expone una API JSON en `/api/productos`:

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/productos` | Devuelve todos los productos. |
| `GET` | `/api/productos/:id` | Busca un producto por su ID. |
| `POST` | `/api/productos` | Registra un producto. |
| `PUT` | `/api/productos/:id` | Actualiza un producto existente. |
| `DELETE` | `/api/productos/:id` | Elimina un producto. |

Ejemplo del cuerpo JSON para crear o actualizar un producto:

```json
{
  "nombre": "Empanada de queso",
  "categoria": "FESTIN SALADO",
  "precio": 1.5,
  "descripcion": "Empanada rellena de queso.",
  "imagen": "./imagenes/Empanada-queso.webp"
}
```

Los productos iniciales están definidos en `server.js`. Se aceptan productos con nombre, categoría y precio mayor que cero. La API responde con el producto o la lista en formato JSON; cuando un producto no existe, devuelve el estado `404`.

## Estructura principal

```text
.
├── server.js          # Servidor Express y API de productos
├── public/
│   ├── *.html         # Páginas de la aplicación
│   ├── codigo.js      # Interacciones del sitio y consumo de la API
│   ├── estilos.css    # Estilos
│   └── imagenes/      # Imágenes de productos
└── package.json       # Dependencias del proyecto
```

## Consideraciones

- El catálogo se conserva en memoria mientras el servidor está ejecutándose. Los cambios hechos desde Administración se pierden al reiniciar el servidor.
- El inicio de sesión, el registro y el proceso de pago son demostraciones del lado del cliente; no autentican usuarios ni procesan pagos reales.
- El proyecto no tiene una base de datos configurada.