# Paradise Nursery

Tienda de plantas de interior responsive construida en el proyecto de plantilla Coursera con React, Vite y Redux Toolkit.

## Funcionalidades

- Inicio con acceso directo a la colección de plantas.
- Catálogo organizado en tres categorías con más de seis plantas.
- Tarjetas con fotografía, descripción, precio y botón para agregar al carrito.
- Carrito con contador, cantidades ajustables, eliminación de productos y totales calculados.
- El carrito se conserva en el navegador mediante `localStorage`.
- Diseño adaptable a pantallas pequeñas y grandes.
- Compilación estática preparada para GitHub Pages.

## Ejecutar localmente

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
npm run preview
```

La carpeta `dist` contiene la versión compilada para publicar en GitHub Pages o en otro servicio de hosting estático.

## Estructura principal

- `src/App.jsx`: navegación y páginas de inicio, catálogo y carrito.
- `src/AboutUs.jsx`: presentación de Paradise Nursery.
- `src/ProductList.jsx`: productos y categorías.
- `src/CartSlice.jsx` y `src/store.js`: estado Redux Toolkit y persistencia.
- `src/CartItem.jsx`: controles de cantidad y eliminación.
- `src/App.css`: estilos y diseño responsive.

Para GitHub Pages, publica el contenido de `dist` en Pages tras ejecutar `npm run build`.
