import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();
    
    // Lấy thông tin User từ LocalStorage
    const user = JSON.parse(localStorage.getItem('user')) || { name: 'User', roles: [] };
    
    // Kiểm tra quyền (Doctor hoặc Admin)
    const isDoctor = user.roles && (user.roles.includes('DOCTOR') || user.roles.includes('ADMIN'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    // Class CSS chung cho các link (để đỡ lặp lại code)
    const navLinkClass = ({ isActive }) => 
        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
            isActive 
            ? 'bg-primary/10 text-primary dark:bg-primary/20' 
            : 'text-slate-600 hover:bg-slate-50 hover:text-primary dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
        }`;

    return (
        <aside className="hidden w-72 flex-col justify-between border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:flex h-screen fixed left-0 top-0 z-30">
            <div>
                {/* BRAND LOGO */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/30">
                        <span className="material-symbols-outlined text-[24px]">monitor_heart</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">GlucoGuard</h1>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Giải pháp MedTech</p>
                    </div>
                </div>

                {/* NAVIGATION */}
                <nav className="flex flex-col gap-2">
                    
                    {/* --- MENU DÀNH CHO BÁC SĨ --- */}
                    {isDoctor && (
                        <NavLink to="/dashboard/doctor/patients" className={navLinkClass}>
                            <span className="material-symbols-outlined text-[22px]">groups</span>
                            Quản lý Bệnh nhân
                        </NavLink>
                    )}

                    {/* --- MENU DÀNH CHO BỆNH NHÂN (Ẩn nếu là Bác sĩ) --- */}
                    {!isDoctor && (
                        <>
                            <NavLink to="/dashboard/predict" className={navLinkClass}>
                                <span className="material-symbols-outlined text-[22px] fill-1">add_circle</span>
                                Đánh giá mới
                            </NavLink>
                            
                            <NavLink to="/dashboard/history" className={navLinkClass}>
                                <span className="material-symbols-outlined text-[22px]">history</span>
                                Lịch sử & Biểu đồ
                            </NavLink>
                        </>
                    )}

                    {/* --- MENU CHUNG --- */}
                    <NavLink to="/dashboard/profile" className={navLinkClass}>
                        <span className="material-symbols-outlined text-[22px]">person</span>
                        Hồ sơ cá nhân
                    </NavLink>
                </nav>
            </div>

            {/* USER PROFILE & LOGOUT */}
            <div>
                <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800 mb-3">
                    {/* Avatar Logic: Có ảnh thì hiện ảnh, không thì hiện chữ cái đầu */}
                    <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-slate-200 flex items-center justify-center text-primary font-bold text-lg">
                        {user.avatar ? (
                            <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                            user.name ? user.name.charAt(0).toUpperCase() : 'U'
                        )}
                    </div>
                    
                    <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white truncate w-32">
                            {user.name}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 truncate w-32">
                            {user.roles && user.roles.length > 0 ? user.roles[0] : 'Bệnh nhân'}
                        </span>
                    </div>
                </div>
                
                <button 
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 rounded-lg border border-red-100 bg-red-50 p-2 text-sm font-medium text-red-600 hover:bg-red-100 transition-colors"
                >
                    <span className="material-symbols-outlined text-[20px]">logout</span>
                    Đăng xuất
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;