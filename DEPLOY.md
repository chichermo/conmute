# Despliegue EcoCommute BE

## Opción 1: Vercel (Frontend - recomendado)

### Desde la web (sin CLI)

1. Ve a [vercel.com](https://vercel.com) e inicia sesión.
2. Haz clic en **Add New** → **Project**.
3. Importa tu repositorio (GitHub, GitLab o Bitbucket).
4. **Root Directory**: selecciona `eco-commute-be/frontend` o `frontend` si estás en el monorepo.
5. **Framework Preset**: Next.js (debe detectarse solo).
6. **Variables de entorno**:
   - `NEXT_PUBLIC_API_URL`: URL de tu API (ej. `https://tu-backend.railway.app`)
7. Haz clic en **Deploy**.

### Desde la terminal (Vercel CLI)

```bash
cd eco-commute-be/frontend
npx vercel
```

Si es la primera vez, te pedirá iniciar sesión. Para producción:

```bash
npx vercel --prod
```

Variables de entorno: configúralas en el panel de Vercel o:

```bash
vercel env add NEXT_PUBLIC_API_URL
```

## Opción 2: Backend (API)

El backend (Express + MongoDB) se puede desplegar en:

- **Railway**: [railway.app](https://railway.app) – MongoDB y Node
- **Render**: [render.com](https://render.com)
- **Fly.io**: [fly.io](https://fly.io)

Variables necesarias:
- `MONGODB_URI` (ej. MongoDB Atlas)
- `JWT_SECRET`
- `PORT` (lo define la plataforma)

## Notas

- El frontend llama a la API con `NEXT_PUBLIC_API_URL`. En producción debe apuntar al backend desplegado.
- Si desplegas solo el frontend, la app funcionará en modo lectura (búsqueda de trenes, etc.) si usas APIs externas, pero auth, challenges, etc. requieren el backend.
