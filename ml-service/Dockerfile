# 1. Chọn Base Image (Môi trường Python 3.9 gọn nhẹ)
FROM python:3.9-slim

# 2. Thiết lập thư mục làm việc trong Container
WORKDIR /app

# 3. Copy file requirements để cài thư viện trước (Tận dụng Cache của Docker)
COPY requirements.txt .

# 4. Cài đặt các thư viện (Thêm --no-cache-dir để giảm dung lượng image)
# Cài thêm libgomp1 vì LightGBM cần nó
RUN apt-get update && apt-get install -y libgomp1
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy toàn bộ code và models vào Container
COPY . .

# 6. Mở cổng 8000 (Cổng mà FastAPI chạy)
EXPOSE 8000

# 7. Lệnh chạy mặc định khi Container khởi động
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]