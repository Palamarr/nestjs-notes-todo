FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install  # Все, включаючи dev для nest build

COPY . .

RUN npm run build

# Діагностика: покаже, де main.js (залиш, щоб в логах побачити)
RUN find /app -name "main.js" || echo "main.js не знайдено!"

CMD ["node", "dist/src/main.js"]
