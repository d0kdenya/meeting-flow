# Build frontend
FROM node:24-bookworm-slim AS frontend-builder

WORKDIR /app/frontend

COPY frontend/package.json frontend/package-lock.json ./

RUN npm ci

COPY frontend/ ./

RUN npm run build


# Build backend
FROM node:24-bookworm-slim AS backend-builder

WORKDIR /app/backend

COPY backend/package.json backend/package-lock.json ./

RUN npm ci

COPY backend/ ./

RUN npm run build


# Install dependencies
FROM node:24-bookworm-slim AS backend-dependencies

WORKDIR /app/backend

COPY backend/package.json backend/package-lock.json ./

RUN npm ci --omit=dev


# Runtime
FROM node:24-bookworm-slim AS production

LABEL org.opencontainers.image.title="MeetingFlow"
LABEL org.opencontainers.image.description="AI-powered meeting analysis application"
LABEL org.opencontainers.image.authors="sh0cker"
LABEL org.opencontainers.image.version="1.0.0"

ENV NODE_ENV=production
ENV PORT=3100

WORKDIR /app/backend

COPY --from=backend-dependencies --chown=node:node \
    /app/backend/node_modules ./node_modules

COPY --from=backend-builder --chown=node:node \
    /app/backend/dist ./dist

COPY --from=backend-builder --chown=node:node \
    /app/backend/package.json ./package.json

COPY --from=frontend-builder --chown=node:node \
    /app/frontend/dist /app/frontend/dist

USER node

EXPOSE 3100

HEALTHCHECK --interval=30s --timeout=5s \
    --start-period=15s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3100) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "dist/main.js"]