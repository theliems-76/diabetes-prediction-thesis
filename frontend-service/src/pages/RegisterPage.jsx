import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '', password: '', full_name: '', age: ''
    });

    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            // Ép kiểu age sang số
            await axiosClient.post('/auth/register', { ...formData, age: parseInt(formData.age) });
            toast.success("Đăng ký thành công! Vui lòng đăng nhập.");
            navigate('/login');
        } catch (error) {
            toast.error(error.response?.data?.error || "Đăng ký thất bại");
        }
    };

    return (
        <div className="container">
            <h2>Đăng Ký Tài Khoản</h2>
            <form onSubmit={handleRegister}>
                <input name="full_name" placeholder="Họ và tên" onChange={handleChange} required />
                <input name="age" type="number" placeholder="Tuổi" onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
                <input name="password" type="password" placeholder="Mật khẩu" onChange={handleChange} required />
                <button type="submit">Đăng Ký</button>
            </form>
            <p style={{marginTop: '15px'}}>
                Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
            </p>
        </div>
    );
};
export default RegisterPage;