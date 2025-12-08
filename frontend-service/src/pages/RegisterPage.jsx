import React from 'react';
import { Link } from 'react-router-dom';

const RegisterPage = () => {
    return (
        <div>
            <h1>Trang Đăng Ký</h1>
            <Link to="/login">Đã có tài khoản? Đăng nhập</Link>
        </div>
    );
};
export default RegisterPage;