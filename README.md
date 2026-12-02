# Atelier Cacao

Aplicación web full-stack para una marca artesanal de chocolate de especialidad. Incluye un catálogo visual de 10 tabletas con identidad unificada, vista de detalle, carrito, favoritos, autenticación con JWT, historial de pedidos y backend con persistencia en PostgreSQL y envío de notificaciones por correo electrónico.

> **Enlaces del proyecto:**
> - **Demo en vivo:** [https://atelier-cacao.vercel.app](https://atelier-cacao.vercel.app)
> - **Repositorio:** [https://github.com/ruben40dev/atelier-cacao](https://github.com/ruben40dev/atelier-cacao)
> - **API Backend:** [https://atelier-cacao-api.onrender.com/api/health](https://atelier-cacao-api.onrender.com/api/health)
> - **Portfolio:** [https://ruben-fuego.vercel.app](https://ruben-fuego.vercel.app)

---

## Características principales

- **Catálogo curado de 10 tabletas:** variedades de cacao negro, con leche y blanco con orígenes e ingredientes específicos (Ecuador, Madagascar, Piamonte, Pistacho y Sal Maldon, Naranja Confitada, Frambuesa Liofilizada, Sin Azúcares Añadidos, Flor de Sal y Pimienta Rosa, Aceite de Oliva y Romero, entre otras).
- **Identidad visual coherente:** fotografía de producto estandarizada con envoltorio kraft, detalle de ingredientes y recursos gráficos optimizados para web.
- **Autenticación y pedidos en PostgreSQL:** registro, inicio de sesión, recuperación de contraseña, gestión de pedidos y envío automático de correos mediante `mailer.ts`.
- **Arquitectura full-stack tipada:** frontend en React + TypeScript + Vite y backend en Node.js + Express + TypeScript conectado a PostgreSQL.

---

## Stack tecnológico

### Frontend

- **React** + **TypeScript** + **Vite** + **Tailwind CSS**
- Gestión de estado en `src/store/useStore.ts` (Zustand) y animaciones con `motion`
- Recursos estáticos en `public/tabletas`

### Backend & Datos

- **Node.js** + **Express** + **TypeScript** (`backend/index.ts`)
- **PostgreSQL** (`backend/db.ts` y `docker-compose.yml` con `postgres:16-alpine`)
- **Autenticación y correos:** `bcryptjs`, `jsonwebtoken` y `nodemailer` (`backend/mailer.ts`)

---

## Estructura del proyecto

```text
atelier-cacao/
├── backend/
│   ├── db.ts
│   ├── index.ts
│   ├── mailer.ts
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── tabletas/
│   ├── src/
│   │   ├── assets/
│   │   ├── store/
│   │   ├── App.tsx
│   │   ├── App.css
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

El servidor arrancará en `http://localhost:3001` y creará automáticamente las tablas y los 10 productos iniciales.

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

- **Base de datos PostgreSQL:** Neon o Supabase (`DATABASE_URL`).
- **Backend (`backend/`):** Render o Railway (`npm install`, arranque `npm start`). Variables: `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN` (y opcionalmente `GMAIL_USER` / `GMAIL_APP_PASSWORD`).
- **Frontend (`frontend/`):** Vercel (Root Directory `frontend`, variable `VITE_API_URL` apuntando a la URL pública del backend).
