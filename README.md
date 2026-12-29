# Gestor de Tareas

Aplicación de gestión de tareas hecha en **React**. Permite crear, editar, completar y eliminar tareas, con persistencia en una API REST. Además incluye una sección de contactos.

## Tecnologías

- **React** + **Vite**
- **React Router** (navegación entre páginas)
- **Axios** (peticiones HTTP, con interceptor)
- **json-server** (API REST simulada)

## Requisitos

- **Node.js** (recomendado gestionarlo con [nvm](https://github.com/coreybutler/nvm-windows))
- **npm**

## Instalación

```bash
npm install
```

## Cómo ejecutarlo

La app necesita **dos procesos corriendo a la vez** (en dos terminales distintas):

**1. El servidor de datos (json-server), en el puerto 3001:**

```bash
npx json-server --watch db.json --port 3001
```

> Según la versión de json-server, el comando puede ser `npx json-server db.json --port 3001` (sin `--watch`).

**2. La aplicación (Vite):**

```bash
npm run dev
```

Luego abrí la URL que muestra Vite (por defecto http://localhost:5173).

## Estructura del proyecto

```
src/
├── api/          Cliente axios (con interceptor de Authorization) y funciones de la API
├── hooks/        Hooks personalizados: useTareas, useContacts, useLocalStorage
├── components/   Componentes y páginas
db.json           Base de datos de json-server (tareas y contactos)
```

## Funcionalidades

- CRUD completo de tareas (crear, listar, editar, eliminar).
- Marcar y desmarcar tareas como completadas.
- Separación de tareas en pendientes y completadas.
- Estados de **carga** y **error** al consumir la API.
- Listado de contactos.
- Persistencia de datos vía API REST (json-server).
- Interceptor de axios que agrega el header `Authorization` a cada petición.

## Rutas principales

| Ruta | Descripción |
|------|-------------|
| `/` | Lista de tareas general |
| `/tareas/nueva` | Crear una tarea |
| `/tareas/:id` | Detalle de una tarea |
| `/tareas/:id/editar` | Editar una tarea |
| `/contactos` | Lista de contactos |
| `/contactos/:id/detalle` | Detalle de un contacto |

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia la app en modo desarrollo |
| `npm run build` | Genera la versión de producción |
| `npm run preview` | Previsualiza la build de producción |