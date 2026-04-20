FROM node:24-alpine AS builder

WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/web/package.json ./apps/web/package.json
RUN npm ci --workspace apps/web --include-workspace-root=false
COPY apps/web ./apps/web
RUN npm --workspace apps/web run build

FROM node:24-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
COPY apps/web/package.json ./apps/web/package.json
RUN npm ci --omit=dev --workspace apps/web --include-workspace-root=false
COPY --from=builder /app/apps/web/build ./apps/web/build
CMD ["node", "./apps/web/build/server/index.js"]