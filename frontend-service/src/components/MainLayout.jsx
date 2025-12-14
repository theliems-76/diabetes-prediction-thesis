import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                {/* Outlet là nơi các trang con (Predict, History...) sẽ hiển thị */}
                <Outlet />
            </div>
        </div>
    );
};

export default MainLayout;