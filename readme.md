# Práctica Módulo 4: Frameworks (React)

Esta aplicación implementa un buscador de miembros de organizaciones de **GitHub** y un explorador de múltiples APIs, cumpliendo con los requisitos básicos y varios puntos opcionales de la práctica.

## 🚀 Objetivos Implementados

### Ejercicio Básico (GitHub)

- **Buscador de Organizaciones:** Input funcional para filtrar por organización (ej. `lemoncode`, `microsoft`).
- **Persistencia del filtro:** Mediante un **Contexto de React**, la organización y la fuente de datos se mantienen al navegar y volver.

### Puntos Opcionales y Ampliaciones

- **Material UI:** Interfaz construida con **MUI v9**.
- **Paginación:** Implementada en todas las fuentes de datos.
- **Multi-API:** Se ha extendido el proyecto para soportar:
  - **Rick & Morty:** Personajes y búsqueda.
  - **Pokémon:** Listado y búsqueda por nombre.
  - **Beers:** Catálogo de cervezas por categoría.
  - **Dog Breeds:** Búsqueda de razas de perros.
  - **Magic (Scryfall):** Buscador de cartas.
- **Custom Hooks:** En la carpeta `common` se ha implementado un `useDebounce` para optimizar las llamadas a las APIs durante la escritura en los filtros.

---

## 📁 Estructura y Componentes Clave

### Lógica de Negocio y Estado

- **`use-member-list.hook.ts`**: Hook principal que gestiona el estado de la lista, la paginación y la llamada a la API correspondiente según la fuente seleccionada.
- **`detail.business.ts`**: Centraliza las peticiones de detalle de todas las APIs, mapeando las respuestas heterogéneas a un modelo de vista único.

### Componentes de Pods

- **`SourceNavigation`**: Controla el cambio entre las diferentes APIs (GitHub, Rick&Morty, etc.).
- **`SearchForm`**: Input de búsqueda principal para la organización o entidad.
- **`FilterForm`**: Filtro secundario que utiliza el `useDebounce` para filtrar la lista cargada.
- **`ListRow`**: Componente de tarjeta reutilizable que muestra la información básica (Avatar, Nombre, ID).
- **`ImageZoomDialog`**: Componente independiente para la visualización ampliada de imágenes con fondo gris y desenfoque.

---

## 🛠️ Instalación

1. `npm install`
2. `npm run dev`
