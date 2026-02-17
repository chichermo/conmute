# EcoCommute BE

**Plataforma de movilidad sostenible para Bélgica** — Optimiza rutas multimodales (bicicleta, tren, bus, coche eléctrico) minimizando CO₂, tiempo y costo.

---

## FASE 1 — Inicialización completada ✓

### Estructura del proyecto

```
eco-commute-be/
├── frontend/          # Next.js App Router + TypeScript
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── store/
│   ├── locales/       # 10 idiomas (es, en, nl, fr, de, ar, ru, uk, zh, ja)
│   ├── pwa/
│   └── public/
├── backend/           # Node.js + Express + MongoDB
│   ├── models/
│   ├── routes/
│   └── services/
├── .env.example
└── package.json
```

### Decisiones técnicas

| Decisión | Razón |
|----------|-------|
| **Next.js App Router** | Enrutamiento moderno, Server Components, mejor SEO. Preparado para PWA. |
| **TypeScript estricto** | Menos bugs, mejor DX, escalabilidad para SaaS. |
| **TailwindCSS v4** | Utility-first, diseño consistente, fácil mantenimiento. |
| **Monorepo (frontend + backend)** | Coordinación sencilla, scripts compartidos desde raíz. |
| **MongoDB + Mongoose** | Flexibilidad de schema, ideal para MVP. Migrable a Postgres si crece. |
| **Zustand** | Estado global ligero, sin boilerplate. Suficiente para MVP. |
| **i18next** | Estándar de i18n en React, soporte RTL (árabe), detección de idioma. |
| **Leaflet + OSM** | Gratuito, sin API keys. Alternativa a Google Maps. |
| **Axios** | Cliente HTTP con interceptores para JWT y errores. |
| **Stripe (test)** | Integración estándar para freemium. |

### Dependencias instaladas

**Frontend:**
- `next`, `react`, `react-dom`
- `tailwindcss`, `@tailwindcss/postcss`
- `leaflet`, `react-leaflet`, `@types/leaflet`
- `axios`
- `zustand`
- `i18next`, `react-i18next`, `i18next-browser-languagedetector`
- `typescript`, `eslint`, `eslint-config-next`

**Backend:**
- `express`, `cors`
- `mongoose`
- `jsonwebtoken`
- `stripe`
- `dotenv`
- `tsx` (dev)

### Cómo ejecutar

```bash
# Desde la raíz del proyecto

# Frontend (puerto 3000)
npm run dev:frontend

# Backend (puerto 4000)
npm run dev:backend
```

### Variables de entorno

Copiar `.env.example` a `.env` y configurar valores reales.

---

## FASE 2 — Backend completada ✓

### Modelos MongoDB (Mongoose)

| Modelo | Campos |
|--------|--------|
| **User** | email, password, language, region, points, premium |
| **Route** | origin, destination, mode, distance, co2Estimated, duration, cost |
| **Challenge** | title, description, rewardPoints, premiumOnly, isActive |

### Endpoints API

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/auth/register` | Registro (email, password, language, region) |
| POST | `/auth/login` | Login (email, password) |
| POST | `/routes/optimize` | Optimizar ruta (origin, destination, distanceKm) |
| GET | `/challenges` | Lista de desafíos activos |
| POST | `/rewards/redeem` | Canjear puntos (rewardId: puntos) — requiere auth |

### Fórmula CO2 (kg/km)

- `bike`: 0
- `bus`: 0.1
- `train`: 0.05
- `electric_car`: 0.08

### Mocks SNCB/STIB

Tiempos y costos simulados (sin API keys). Duración y precio estimados por velocidad media.

### Seed de desafíos

```bash
cd backend && npm run seed
```

### Requisito MongoDB

Ejecutar `mongod` localmente o usar [MongoDB Atlas](https://www.mongodb.com/atlas) con `MONGODB_URI`.

---

## FASE 3 — Frontend completada ✓

### Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Home — inputs origen/destino, geolocalización, optimizar |
| `/routes` | Lista de rutas optimizadas con CO₂, tiempo y costo |
| `/map` | Leaflet con OpenStreetMap, overlay huella CO₂ |
| `/challenges` | Lista de desafíos y puntos |
| `/profile` | Selector de idioma, login/registro, puntos, premium |

### i18n

- 10 idiomas: es, en, nl, fr, de, ar, ru, uk, zh, ja
- Detección automática por navegador
- Cambio manual en perfil
- Soporte RTL (árabe)
- Archivos en `/frontend/locales/`

### Estado (Zustand)

- `token`, `user` — autenticación
- `routeResult` — resultado de optimización

---

## Próximas fases

- **Fase 4:** IA — servicio aiOptimizer
- **Fase 4:** IA — servicio aiOptimizer
- **Fase 5:** PWA — manifest, service worker
- **Fase 6:** Stripe freemium

---

---

## Mejoras: Guía para recién llegados en Bélgica

La app pasó de ser solo un optimizador de rutas a una **guía integral para extranjeros** en Bélgica.

### Nuevas funcionalidades

**Trenes reales (iRail API)**
- Búsqueda de estaciones SNCB/NMBS con autocompletado
- Horarios de trenes en tiempo real entre cualquier par de estaciones
- Sin API key
- API: https://api.irail.be

**Guías prácticas** (contenido en es, en, nl, fr)
- **Transporte**: Cómo usar el tren (SNCB), bus/metro en Bruselas (STIB)
- **Salud**: Ir al médico, seguros
- **Compras**: Supermercados, horarios
- **Trámites**: Registro como extranjero
- **Vida diaria**: Cargar combustible

**Navegación**
- Home: búsqueda de trenes + acceso a guías
- `/guides` — lista de guías por categoría
- `/guides/c/[category]` — guías de una categoría
- `/guides/[slug]` — guía individual

### APIs integradas

| API | Uso |
|-----|-----|
| iRail (api.irail.be) | Estaciones y conexiones de tren |

---

*NO se genera APK ni builds móviles. Solo Web App.*
