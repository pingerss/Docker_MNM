# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

# SỬA LẠI DÒNG NÀY: Chỉ để lệnh chạy, không viết thêm gì cả
CMD ["npm", "start"]