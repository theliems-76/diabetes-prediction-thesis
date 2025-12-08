import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault(); // Chặn reload trang
        try {
            // Gọi API Login
            const res = await axiosClient.post('/auth/login', { email, password });
            
            // Nếu thành công:
            localStorage.setItem('token', res.data.token); // 1. Lưu token
            localStorage.setItem('user', JSON.stringify(res.data.user)); // 2. Lưu info
            toast.success("Đăng nhập thành công!");
            
            navigate('/dashboard'); // 3. Chuyển hướng
        } catch (error) {
            // Nếu lỗi:
            const message = error.response?.data?.error || "Đăng nhập thất bại";
            toast.error(message);
        }
    };

    return (
        <div className="container">
            <h2>Đăng Nhập Hệ Thống</h2>
            <form onSubmit={handleLogin}>
                <input 
                    type="email" placeholder="Email" required 
                    value={email} onChange={(e) => setEmail(e.target.value)}
                />
                <input 
                    type="password" placeholder="Mật khẩu" required 
                    value={password} onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit">Đăng nhập</button>
            </form>
            <p style={{marginTop: '15px'}}>
                Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
            </p>
        </div>
    );
};

export default LoginPage;