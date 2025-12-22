import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false); // Thêm state ẩn/hiện mật khẩu
    
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await axiosClient.post('/auth/login', { email, password });
            
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            toast.success("Đăng nhập thành công!");
            
            navigate('/dashboard');
        } catch (error) {
            const message = error.response?.data?.error || "Đăng nhập thất bại";
            toast.error(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="font-display bg-background-light dark:bg-background-dark min-h-screen flex flex-col overflow-x-hidden antialiased">
            {/* --- HEADER --- */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-10 py-3 sticky top-0 z-50">
                <div className="flex items-center gap-4 text-slate-900 dark:text-white">
                    <div className="size-6 text-primary">
                        {/* Logo SVG */}
                        <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_6_543)">
                                <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" fill="currentColor"></path>
                                <path clipRule="evenodd" d="M7.24189 26.4066C7.31369 26.4411 7.64204 26.5637 8.52504 26.3738C9.59462 26.1438 11.0343 25.5311 12.7183 24.4963C14.7583 23.2426 17.0256 21.4503 19.238 19.238C21.4503 17.0256 23.2426 14.7583 24.4963 12.7183C25.5311 11.0343 26.1438 9.59463 26.3738 8.52504C26.5637 7.64204 26.4411 7.31369 26.4066 7.24189C26.345 7.21246 26.143 7.14535 25.6664 7.1918C24.9745 7.25925 23.9954 7.5498 22.7699 8.14278C20.3369 9.32007 17.3369 11.4915 14.4142 14.4142C11.4915 17.3369 9.32007 20.3369 8.14278 22.7699C7.5498 23.9954 7.25925 24.9745 7.1918 25.6664C7.14534 26.143 7.21246 26.345 7.24189 26.4066ZM29.9001 10.7285C29.4519 12.0322 28.7617 13.4172 27.9042 14.8126C26.465 17.1544 24.4686 19.6641 22.0664 22.0664C19.6641 24.4686 17.1544 26.465 14.8126 27.9042C13.4172 28.7617 12.0322 29.4519 10.7285 29.9001L21.5754 40.747C21.6001 40.7606 21.8995 40.931 22.8729 40.7217C23.9424 40.4916 25.3821 39.879 27.0661 38.8441C29.1062 37.5904 31.3734 35.7982 33.5858 33.5858C35.7982 31.3734 37.5904 29.1062 38.8441 27.0661C39.879 25.3821 40.4916 23.9425 40.7216 22.8729C40.931 21.8995 40.7606 21.6001 40.747 21.5754L29.9001 10.7285ZM29.2403 4.41187L43.5881 18.7597C44.9757 20.1473 44.9743 22.1235 44.6322 23.7139C44.2714 25.3919 43.4158 27.2666 42.252 29.1604C40.8128 31.5022 38.8165 34.012 36.4142 36.4142C34.012 38.8165 31.5022 40.8128 29.1604 42.252C27.2666 43.4158 25.3919 44.2714 23.7139 44.6322C22.1235 44.9743 20.1473 44.9757 18.7597 43.5881L4.41187 29.2403C3.29027 28.1187 3.08209 26.5973 3.21067 25.2783C3.34099 23.9415 3.8369 22.4852 4.54214 21.0277C5.96129 18.0948 8.43335 14.7382 11.5858 11.5858C14.7382 8.43335 18.0948 5.9613 21.0277 4.54214C22.4852 3.8369 23.9415 3.34099 25.2783 3.21067C26.5973 3.08209 28.1187 3.29028 29.2403 4.41187Z" fill="currentColor" fillRule="evenodd"></path>
                            </g>
                            <defs>
                                <clipPath id="clip0_6_543"><rect fill="white" height="48" width="48"></rect></clipPath>
                            </defs>
                        </svg>
                    </div>
                    <h2 className="text-lg font-bold leading-tight tracking-tight">HealthPredict</h2>
                </div>
                <div className="flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-400 hidden sm:flex">
                    <a className="hover:text-primary transition-colors" href="#">Trợ giúp</a>
                    <a className="hover:text-primary transition-colors" href="#">Về chúng tôi</a>
                </div>
            </header>

            {/* --- MAIN CONTENT --- */}
            <main className="flex-grow flex items-center justify-center p-4 sm:p-8 relative z-10">
                <div className="w-full max-w-[480px] bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-100 dark:border-slate-800 p-8 sm:p-10 flex flex-col gap-6">
                    <div className="text-center space-y-2">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-2">
                            <span className="material-symbols-outlined text-4xl">medical_services</span>
                        </div>
                        <h1 className="text-slate-900 dark:text-white text-3xl font-bold tracking-tight leading-tight">Đăng nhập tài khoản</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">
                            Truy cập bảng theo dõi sức khỏe tiểu đường của bạn.
                        </p>
                    </div>

                    {/* FORM */}
                    <form onSubmit={handleLogin} className="flex flex-col gap-5">
                        <label className="flex flex-col gap-2">
                            <span className="text-slate-900 dark:text-white text-sm font-medium leading-normal">Địa chỉ Email</span>
                            <div className="relative">
                                <input 
                                    className="form-input w-full rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary h-12 pl-4 pr-4 placeholder:text-slate-400 text-base transition-colors" 
                                    placeholder="ten@vidu.com" 
                                    type="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </label>

                        <label className="flex flex-col gap-2">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-900 dark:text-white text-sm font-medium leading-normal">Mật khẩu</span>
                                <a className="text-primary text-sm font-medium hover:text-primary-hover transition-colors" href="#">Quên mật khẩu?</a>
                            </div>
                            <div className="relative flex w-full items-stretch">
                                <input 
                                    className="form-input w-full rounded-lg rounded-r-none border-r-0 border-slate-300 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary h-12 pl-4 pr-2 placeholder:text-slate-400 text-base transition-colors z-10" 
                                    placeholder="••••••••••••" 
                                    type={showPassword ? "text" : "password"} 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button 
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="flex items-center justify-center px-3 rounded-r-lg border border-l-0 border-slate-300 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {showPassword ? "visibility_off" : "visibility"}
                                    </span>
                                </button>
                            </div>
                        </label>

                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="mt-2 w-full bg-primary hover:bg-primary-hover text-white font-semibold h-12 rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-slate-900 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                            ) : (
                                <span className="material-symbols-outlined text-[20px]">lock</span>
                            )}
                            {isLoading ? "Đang xử lý..." : "Đăng nhập"}
                        </button>
                    </form>

                    <div className="flex flex-col items-center gap-6 mt-2">
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                            Chưa có tài khoản? <Link to="/register" className="text-primary font-medium hover:underline">Đăng ký</Link>
                        </p>
                        <div className="w-full border-t border-slate-100 dark:border-slate-800"></div>
                        <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-xs font-medium">
                            <span className="material-symbols-outlined text-[16px]">verified_user</span>
                            <span>Tuân thủ HIPAA • Mã hóa SSL</span>
                        </div>
                    </div>
                </div>
            </main>

            {/* --- DECORATION --- */}
            <div className="fixed bottom-0 right-0 z-0 opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-[400px] text-primary">ecg_heart</span>
            </div>
        </div>
    );
};

export default LoginPage;