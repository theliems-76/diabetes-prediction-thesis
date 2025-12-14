import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user')) || { name: 'User' };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="sidebar">
            <h2>Diabetes Care 🩺</h2>
            
            <div style={{marginBottom: '20px', paddingLeft: '10px', fontSize: '0.9rem', color: '#cbd5e1'}}>
                Xin chào, <strong>{user.name}</strong>
            </div>

            <nav>
                <NavLink to="/dashboard/predict" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
                    🔍 Dự đoán Nguy cơ
                </NavLink>
                <NavLink to="/dashboard/history" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
                    📈 Lịch sử & Biểu đồ
                </NavLink>
                <NavLink to="/dashboard/profile" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
                    👤 Thông tin cá nhân
                </NavLink>
            </nav>

            <button onClick={handleLogout} className="logout-btn">Đăng xuất</button>
        </div>
    );
};

export default Sidebar;