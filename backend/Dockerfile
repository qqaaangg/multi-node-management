FROM node:20.18.1 AS build

WORKDIR /app

COPY . .
RUN npm install --mode=production
ENV NODE_ENV=production
CMD ["node", "dist/server.js", "--env", "production", "--max-memory", "1024M", "--cluster", "2"]
EXPOSE 3000
