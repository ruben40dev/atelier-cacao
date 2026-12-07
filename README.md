# Atelier Cacao

Aplicación web full-stack para una casa artesanal de chocolatería **Bean-to-Bar**. Combina un preludio de bienvenida animado (`AtelierPrelude`), descarga directa de la carta en PDF, catálogo dinámico de 10 tabletas de origen único en formato `16:9`, sección editorial (*Quiénes Somos* y *El Oficio*), maridajes interactivos, carrito, favoritos, autenticación con JWT, historial de pedidos en PostgreSQL y correos transaccionales.

> **Enlaces del proyecto:**
> - **Demo en vivo:** [https://atelier-cacao.vercel.app](https://atelier-cacao.vercel.app)
> - **Repositorio:** [https://github.com/ruben40dev/atelier-cacao](https://github.com/ruben40dev/atelier-cacao)
> - **API Backend:** [https://atelier-cacao-api.onrender.com/api/health](https://atelier-cacao-api.onrender.com/api/health)
> - **Portfolio:** [https://ruben-fuego.vercel.app](https://ruben-fuego.vercel.app)

---

## Características principales

- **Preludio animado y navegación editorial:** apertura lenta con emblema minimalista en SVG, acceso directo a *Ver la Carta*, *Quiénes Somos*, *El Oficio* y *Maridajes*, además de exportación instantánea de la carta completa en PDF (`Atelier-Cacao-Carta.pdf`).
- **Catálogo curado de 10 tabletas:** variedades de chocolate negro, con leche y blanco en encuadre `16:9` (Ecuador, Madagascar, Piamonte, Pistacho y Sal Maldon, Naranja Confitada, Frambuesa Liofilizada, Chocolate Negro 85%, Almendra Tostada Sin Azúcares Añadidos, Santo Tomé Pimienta Rosa y Flor de Sal, y AOVE con Romero).
- **Autenticación y pedidos en PostgreSQL:** registro, inicio de sesión, verificación de sesión (`/api/auth/me`), recuperación de contraseña con límite de intentos, historial de pedidos y correos HTML mediante `mailer.ts`.
- **Arquitectura full-stack tipada:** frontend en React 19 + TypeScript + Vite y backend en Express 5 + TypeScript (`backend/store.ts` con soporte PostgreSQL y respaldo automático en memoria en desarrollo local).

---

## Stack tecnológico

### Frontend

- **React 19** + **TypeScript** + **Vite** + **Tailwind CSS v4**
- Tipografía editorial (`Playfair Display`, `Plus Jakarta Sans`, `JetBrains Mono`) y animaciones con `motion`
- Estado persistente en `src/store/useStore.ts` (Zustand) y generación de carta en PDF con `jspdf`

### Backend & Datos

- **Node.js** + **Express 5** + **TypeScript** (`backend/index.ts`, `backend/store.ts`, `backend/db.ts`)
- **PostgreSQL** (`pg`, con `docker-compose.yml` en local o Neon en producción)
- **Autenticación y correos:** `bcryptjs`, `jsonwebtoken` y `nodemailer` (`backend/mailer.ts`)

---

## Estructura del proyecto

```text
atelier-cacao/
├── backend/
│   ├── db.ts
│   ├── index.ts
│   ├── mailer.ts
│   ├── store.ts
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── tabletas/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── store/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   └── package.json
├── .gitignore
├── docker-compose.yml
└── README.md
```

---

## Puesta en marcha en local

### 1. Base de datos (PostgreSQL con Docker)

```bash
docker compose up -d
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

El servidor arrancará en `http://localhost:3001` y creará automáticamente las tablas y los 10 productos iniciales (en desarrollo local sin PostgreSQL activo usa un almacén en memoria automáticamente).

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Abre `http://localhost:5173` en el navegador.

---

## Despliegue en producción

- **Base de datos PostgreSQL:** Neon (`DATABASE_URL`).
- **Backend (`backend/`):** Render (`npm install`, arranque `npm start`). Variables: `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN` (y opcionalmente `GMAIL_USER` / `GMAIL_APP_PASSWORD`).
- **Frontend (`frontend/`):** Vercel (Root Directory `frontend`, variable `VITE_API_URL` apuntando a la URL pública del backend).
