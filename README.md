# DiscoStore API

API REST para gestionar el catálogo de álbumes de una tienda de música.
Construida con Node.js, Express, SQLite nativo y Zod.

## Requisitos

- Node.js v22.5.0 o superior
- pnpm

## Instalación

```bash
pnpm install
```

## Configuración

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:
HOST=localhost

PORT=3000

## Cómo ejecutar

```bash
# Modo desarrollo (recarga automática con nodemon)
pnpm dev

# Modo producción
pnpm start
```

## Cómo poblar la base de datos

No se requiere ningún paso manual. Al ejecutar el servidor por primera vez,
la base de datos SQLite (`data/albumes.db`) se crea automáticamente y se
puebla con los datos del archivo `albumes.json`, que contiene 7 álbumes iniciales.

## Endpoints disponibles

| Método   | Ruta              | Descripción                              | Código |
|----------|-------------------|------------------------------------------|--------|
| GET      | /                 | Información de la API                    | 200    |
| GET      | /albumes          | Lista de slugs de todos los álbumes      | 200    |
| GET      | /album/:slug      | Detalle completo de un álbum             | 200    |
| GET      | /genero/:genero   | Slugs de álbumes de un género            | 200    |
| GET      | /search/:text     | Búsqueda libre en título, artista y más  | 200    |
| POST     | /albumes          | Crear un nuevo álbum                     | 201    |
| PUT      | /album/:slug      | Actualizar un álbum existente            | 200    |
| DELETE   | /album/:slug      | Eliminar un álbum                        | 204    |
| GET      | /imagenes/*       | Servir imágenes estáticas                | 200    |

## Estructura del proyecto
disco-store/

├── data/

│   ├── albumes.js      # Repositorio (acceso a SQLite)

│   └── CREATE.sql      # Script de creación de tabla

├── routes/

│   └── albumes/

│       ├── getAll.js

│       ├── getBySlug.js

│       ├── getByGenero.js

│       ├── search.js

│       ├── search.schema.js

│       ├── create.js

│       ├── create.schema.js

│       ├── update.js

│       ├── update.schema.js

│       └── remove.js

├── imagenes/           # Imágenes estáticas

├── albumes.json        # Datos iniciales

├── index.js            # Entrada principal

├── .env                # Variables de entorno (no se sube al repo)

└── package.json