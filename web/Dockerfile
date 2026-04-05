FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Объявляем переменные, которые придут из GitLab CI/CD или docker-compose
ARG NEXT_PUBLIC_SOCKET_URL
ARG NEXT_PUBLIC_ZEGO_APP_ID
ARG NEXT_PUBLIC_ZEGO_SERVER_SECRET

# Прописываем их в окружение
ENV NEXT_PUBLIC_SOCKET_URL=$NEXT_PUBLIC_SOCKET_URL
ENV NEXT_PUBLIC_ZEGO_APP_ID=$NEXT_PUBLIC_ZEGO_APP_ID
ENV NEXT_PUBLIC_ZEGO_SERVER_SECRET=$NEXT_PUBLIC_ZEGO_SERVER_SECRET

# Собираем оптимизированную версию сайта
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]