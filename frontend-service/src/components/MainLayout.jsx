import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white">
            <Sidebar />
            
            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-full overflow-y-auto md:ml-72 scroll-smooth">
                {/* HEADER */}
                <header className="sticky top-0 z-20 flex w-full items-center justify-between bg-white/80 px-8 py-4 backdrop-blur-md dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                            <span>Bảng điều khiển</span>
                            <span className="material-symbols-outlined text-[10px]">chevron_right</span>
                            <span className="text-primary">Tổng quan</span>
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Hệ thống Quản lý Sức khỏe</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                            <span className="material-symbols-outlined">notifications</span>
                            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>
                        </button>
                    </div>
                </header>

                {/* Dynamic Content */}
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;