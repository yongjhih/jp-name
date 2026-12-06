FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY tsconfig.json vite.config.ts index.html ./
COPY src ./src
COPY bin ./bin
RUN npm run build:cli

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/dist/cli.mjs /app/dist/cli.mjs
COPY --from=builder /app/bin/jp-name /app/bin/jp-name
RUN chmod +x /app/bin/jp-name

ENTRYPOINT ["node", "/app/dist/cli.mjs"]
