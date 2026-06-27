# ---- Stage 1: build the frontend ----
FROM node:20-alpine AS frontend

WORKDIR /app/frontend

COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

# ---- Stage 2: backend runtime (serves the built frontend) ----
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY backend/package.json backend/package-lock.json ./
RUN npm ci --omit=dev

COPY backend/ ./

# Built frontend is served as static files by Express (see server.js)
COPY --from=frontend /app/frontend/dist ./public

CMD ["node", "server.js"]
