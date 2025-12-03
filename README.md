Miguel Zuleta 
Ingenieria web
Semestre 4


# CreditSmart (React + Vite)

Pequeña aplicación demo para comparar productos de crédito, simular cuotas y crear solicitudes de crédito en memoria. Está pensada como un prototipo educativo para mostrar un flujo básico con React y React Router.

## Descripción del proyecto

CreditSmart permite:

- Ver una lista de productos de crédito (préstamos personales, automotriz, hipotecario, microcrédito).
- Filtrar y ordenar productos por nombre, monto y tasa.
- Simular cuotas aproximadas por mes según monto, plazo y tasa.
- Enviar una solicitud local (guardada en memoria durante la sesión).

Este repositorio usa Vite como bundler/servidor de desarrollo para un arranque rápido y recarga en caliente.

## Tecnologías utilizadas

- React
- Vite
- React Router
- JavaScript (ESModules)
- CSS (archivos en `src/`)

## Estructura básica

- `index.html` – punto de entrada
- `src/main.jsx` – bootstrap de React
- `src/App.jsx` – enrutador y layout
- `src/pages/` – páginas (`home`, `simulator`, `apply`)
- `src/components/` – componentes reutilizables (p. ej. tarjeta de producto)
- `src/data/credits.js` – datos de ejemplo

## Instrucciones de instalación

1. Clona el repositorio o descarga el proyecto.
2. Abre una terminal en la carpeta raíz del proyecto (`c:\Users\Angela\creditsmart-react`).
3. Instala dependencias:

```powershell
npm install
```

4. Inicia el servidor de desarrollo:

```powershell
npm run dev
```

5. Abre `http://localhost:5173` en tu navegador (o la URL que muestre Vite).

## Comandos útiles

- `npm run dev` — inicia servidor de desarrollo (HMR)
- `npm run build` — genera la versión de producción en `dist/`
- `npm run preview` — sirve la build de producción localmente

## Solución de problemas comunes

- Pantalla en blanco: abre la consola del navegador (F12) y revisa errores. Muchas veces se debe a rutas de importación con mayúsculas/minúsculas distintas (`CreditCard.jsx` vs `creditCard.jsx`) en sistemas Windows o problemas de dependencias faltantes.
- Error al importar páginas/componentes: verifica que los nombres de archivo y las rutas en `import` coincidan exactamente.
- Si hay errores tras renombrar archivos, reinicia el servidor de desarrollo.

## Cómo contribuir

- Haz fork del repositorio y envía PR con mejoras o correcciones.

## Licencia

Proyecto de ejemplo — libre para modificar.
# CreditSmart (React + Vite)

Pequeña aplicación demo para comparar productos de crédito, simular cuotas y crear solicitudes de crédito en memoria. Está pensada como un prototipo educativo para mostrar un flujo básico con React y React Router.

## Descripción del proyecto

CreditSmart permite:

- Ver una lista de productos de crédito (préstamos personales, automotriz, hipotecario, microcrédito).
- Filtrar y ordenar productos por nombre, monto y tasa.
- Simular cuotas aproximadas por mes según monto, plazo y tasa.
- Enviar una solicitud local (guardada en memoria durante la sesión).

Este repositorio usa Vite como bundler/servidor de desarrollo para un arranque rápido y recarga en caliente.

## Tecnologías utilizadas

- React
- Vite
- React Router
- JavaScript (ESModules)
- CSS (archivos en `src/`)

## Estructura básica

- `index.html` – punto de entrada
- `src/main.jsx` – bootstrap de React
- `src/App.jsx` – enrutador y layout
- `src/pages/` – páginas (`home`, `simulator`, `apply`)
- `src/components/` – componentes reutilizables (p. ej. tarjeta de producto)
- `src/data/credits.js` – datos de ejemplo

## Instrucciones de instalación

1. Clona el repositorio o descarga el proyecto.
2. Abre una terminal en la carpeta raíz del proyecto (`c:\Users\Angela\creditsmart-react`).
3. Instala dependencias:

```powershell
npm install
```

4. Inicia el servidor de desarrollo:

```powershell
npm run dev
```

5. Abre `http://localhost:5173` en tu navegador (o la URL que muestre Vite).

## Comandos útiles

- `npm run dev` — inicia servidor de desarrollo (HMR)
- `npm run build` — genera la versión de producción en `dist/`
- `npm run preview` — sirve la build de producción localmente

## Solución de problemas comunes

- Pantalla en blanco: abre la consola del navegador (F12) y revisa errores. Muchas veces se debe a rutas de importación con mayúsculas/minúsculas distintas (`CreditCard.jsx` vs `creditCard.jsx`) en sistemas Windows o problemas de dependencias faltantes.
- Error al importar páginas/componentes: verifica que los nombres de archivo y las rutas en `import` coincidan exactamente.
- Si hay errores tras renombrar archivos, reinicia el servidor de desarrollo.

## Cómo contribuir

- Haz fork del repositorio y envía PR con mejoras o correcciones.

## Licencia

Proyecto de ejemplo — libre para modificar.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
vue