FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build --prod

RUN npm install -g http-server

EXPOSE 8080

CMD ["http-server", "/app/dist/Frontend-Tekku/browser", "-p", "8080", "-c-1", "--gzip"]
