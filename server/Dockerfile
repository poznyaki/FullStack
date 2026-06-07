FROM node:20-alpine

# Створюємо робочу папку
WORKDIR /app

# Копіюємо package.json та package-lock.json
COPY package*.json ./

# Встановлюємо залежності
RUN npm install

# Копіюємо всі інші файли проєкту
COPY . .

# Вказуємо порт, на якому працює твій Express
EXPOSE 3000

# Команда для запуску
CMD ["node", "index.js"]