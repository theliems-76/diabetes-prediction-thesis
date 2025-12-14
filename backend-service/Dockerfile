# 1. Chọn Base Image (Node.js phiên bản ổn định)
FROM node:20-alpine

# 2. Thiết lập thư mục làm việc
WORKDIR /app

# 3. Copy file package để cài thư viện
COPY package*.json ./

# 4. Cài đặt thư viện
RUN npm install

# 5. Copy toàn bộ source code
COPY . .

# 6. Mở cổng 5000
EXPOSE 5000

# 7. Lệnh chạy server
CMD ["node", "server.js"]