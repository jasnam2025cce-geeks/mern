FROM node:22-slim AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

FROM node:22-slim AS production

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/Server.js ./Server.js
COPY --from=builder /app/Database.js ./Database.js
COPY --from=builder /app/Controller ./Controller
COPY --from=builder /app/Routes ./Routes
COPY --from=builder /app/Models ./Models
COPY --from=builder /app/middlewares ./middlewares

EXPOSE 5000

CMD ["node", "Server.js"]
