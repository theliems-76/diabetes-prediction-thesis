# 1. Chọn Base Image
FROM node:20-alpine

# 2. Thiết lập thư mục làm việc
WORKDIR /app

# 3. Copy package
COPY package*.json ./

# 4. Cài đặt thư viện
RUN npm install

# 5. Copy source code
COPY . .

# 6. Mở cổng 5173 (Cổng mặc định của Vite)
EXPOSE 5173

# 7. Chạy ở chế độ Host (để truy cập từ ngoài container)
CMD ["npm", "run", "dev", "--", "--host"]