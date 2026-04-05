# Используем легковесный Linux + Node.js
FROM node:20-alpine

# Создаем папку для приложения
WORKDIR /app

# Копируем список библиотек и устанавливаем их
COPY package*.json ./
RUN npm install

# Копируем остальной код (index.js)
COPY . .

# Открываем порт 8000
EXPOSE 8000

# Запускаем сервер
CMD ["node", "index.js"]