# syntax=docker/dockerfile:1

# Imagem de DESENVOLVIMENTO: roda o servidor do Vite (hot reload).
FROM node:24-alpine
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
