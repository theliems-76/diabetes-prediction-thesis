import axios from 'axios';

const axiosClient = axios.create({
    baseURL: 'http://localhost:5000/api', // URL của Backend Node.js
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor: Tự động gắn Token vào mọi request nếu có
axiosClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('token'); // Lấy token từ bộ nhớ trình duyệt
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default axiosClient;