import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '', password: '', full_name: '', age: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        
        // Validate cơ bản
        if (!formData.email || !formData.password || !formData.full_name || !formData.age) {
            toast.warning("Vui lòng điền đầy đủ thông tin!");
            return;
        }

        setIsLoading(true);
        try {
            // Ép kiểu age sang số trước khi gửi
            await axiosClient.post('/auth/register', { 
                ...formData, 
                age: parseInt(formData.age) 
            });
            
            toast.success("Đăng ký thành công! Vui lòng đăng nhập.");
            navigate('/login');
        } catch (error) {
            const message = error.response?.data?.error || "Đăng ký thất bại";
            toast.error(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-[#0d171c] dark:text-white min-h-screen flex flex-col antialiased selection:bg-primary/30">
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-40 overflow-hidden">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl"></div>
                <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-gradient-to-bl from-primary/5 to-transparent blur-3xl"></div>
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-center items-center px-4 py-12 sm:px-6 lg:px-8">
                <div className="w-full max-w-[520px] bg-white dark:bg-[#1a262d] rounded-2xl shadow-xl border border-[#e7f0f4] dark:border-[#2a3840] overflow-hidden">
                    <div className="pt-10 pb-2 px-8 flex flex-col items-center text-center">
                        <div className="size-12 mb-4 text-primary bg-primary/10 rounded-xl flex items-center justify-center p-2">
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
                        <h2 className="text-2xl font-bold tracking-tight text-[#0d171c] dark:text-white">Tham gia để Sống Khỏe</h2>
                        <p className="mt-2 text-base text-slate-500 dark:text-slate-400 max-w-sm">Tạo hồ sơ HealthManager AI của bạn để bắt đầu theo dõi và dự đoán nguy cơ tiểu đường.</p>
                    </div>

                    <div className="px-8 pb-10 pt-4">
                        <form onSubmit={handleRegister} className="space-y-5">
                            {/* --- Full Name --- */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-medium text-[#0d171c] dark:text-slate-200" htmlFor="full-name">Họ và tên</label>
                                <div className="relative">
                                    <input 
                                        className="form-input block w-full rounded-lg border-[#cee0e8] dark:border-slate-600 bg-[#f8fbfc] dark:bg-slate-800 text-[#0d171c] dark:text-white placeholder:text-[#49829c]/70 dark:placeholder:text-slate-500 focus:border-primary focus:ring-primary dark:focus:border-primary dark:focus:ring-primary h-12 sm:text-sm pl-4 pr-10" 
                                        id="full-name" 
                                        name="full_name" // Khớp với state
                                        placeholder="Nguyễn Văn A" 
                                        type="text" 
                                        value={formData.full_name}
                                        onChange={handleChange}
                                        required 
                                    />
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                        <span className="material-symbols-outlined text-slate-400 text-[20px]">person</span>
                                    </div>
                                </div>
                            </div>

                            {/* --- Email --- */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-medium text-[#0d171c] dark:text-slate-200" htmlFor="email">Địa chỉ Email</label>
                                <div className="relative">
                                    <input 
                                        className="form-input block w-full rounded-lg border-[#cee0e8] dark:border-slate-600 bg-[#f8fbfc] dark:bg-slate-800 text-[#0d171c] dark:text-white placeholder:text-[#49829c]/70 dark:placeholder:text-slate-500 focus:border-primary focus:ring-primary dark:focus:border-primary dark:focus:ring-primary h-12 sm:text-sm pl-4 pr-10" 
                                        id="email" 
                                        name="email" 
                                        placeholder="ten@vidu.com" 
                                        type="email" 
                                        value={formData.email}
                                        onChange={handleChange}
                                        required 
                                    />
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                        <span className="material-symbols-outlined text-slate-400 text-[20px]">mail</span>
                                    </div>
                                </div>
                            </div>

                            {/* --- Age & Password --- */}
                            <div className="flex flex-col sm:flex-row gap-5">
                                {/* Age */}
                                <div className="flex flex-col gap-1.5 sm:w-1/3">
                                    <label className="text-sm font-medium text-[#0d171c] dark:text-slate-200" htmlFor="age">Tuổi</label>
                                    <div className="relative">
                                        <input 
                                            className="form-input block w-full rounded-lg border-[#cee0e8] dark:border-slate-600 bg-[#f8fbfc] dark:bg-slate-800 text-[#0d171c] dark:text-white placeholder:text-[#49829c]/70 dark:placeholder:text-slate-500 focus:border-primary focus:ring-primary dark:focus:border-primary dark:focus:ring-primary h-12 sm:text-sm pl-4 pr-3" 
                                            id="age" 
                                            name="age" 
                                            placeholder="45" 
                                            type="number" 
                                            min="1" max="120"
                                            value={formData.age}
                                            onChange={handleChange}
                                            required 
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="flex flex-col gap-1.5 sm:w-2/3">
                                    <label className="text-sm font-medium text-[#0d171c] dark:text-slate-200" htmlFor="password">Mật khẩu</label>
                                    <div className="relative group">
                                        <input 
                                            className="form-input block w-full rounded-lg border-[#cee0e8] dark:border-slate-600 bg-[#f8fbfc] dark:bg-slate-800 text-[#0d171c] dark:text-white placeholder:text-[#49829c]/70 dark:placeholder:text-slate-500 focus:border-primary focus:ring-primary dark:focus:border-primary dark:focus:ring-primary h-12 sm:text-sm pl-4 pr-10" 
                                            id="password" 
                                            name="password" 
                                            placeholder="Tạo mật khẩu an toàn" 
                                            type={showPassword ? "text" : "password"}
                                            value={formData.password}
                                            onChange={handleChange}
                                            required 
                                        />
                                        <div 
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer hover:text-primary text-slate-400 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-[20px]">
                                                {showPassword ? "visibility_off" : "visibility"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Terms */}
                            <div className="flex items-start">
                                <div className="flex h-5 items-center">
                             <input type="checkbox" id="terms" name="terms" required className="h-4 w-4 accent-primary cursor-pointer" />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label className="font-normal text-slate-500 dark:text-slate-400" htmlFor="terms">
                                        Tôi đồng ý với <a className="font-medium text-primary hover:text-primary/80 hover:underline" href="#">Điều khoản Dịch vụ</a> và <a className="font-medium text-primary hover:text-primary/80 hover:underline" href="#">Chính sách Quyền riêng tư</a>.
                                    </label>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-2">
                                <button 
                                    type="submit" 
                                    disabled={isLoading}
                                    className="group relative flex w-full justify-center rounded-lg bg-primary px-3 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0b8cc7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                        {isLoading ? (
                                            <span className="material-symbols-outlined animate-spin text-white/60">progress_activity</span>
                                        ) : (
                                            <span className="material-symbols-outlined text-white/60 group-hover:text-white transition-colors text-[20px]">lock</span>
                                        )}
                                    </span>
                                    {isLoading ? "Đang xử lý..." : "Đăng ký"}
                                </button>
                            </div>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Đã có tài khoản? 
                                <Link to="/login" className="ml-1 font-semibold text-primary hover:text-[#0b8cc7] transition-colors">Đăng nhập</Link>
                            </p>
                        </div>

                        <div className="mt-6 flex justify-center items-center gap-2 text-xs text-slate-400 dark:text-slate-600 opacity-80">
                            <span className="material-symbols-outlined text-[16px]">verified_user</span>
                            <span>Tuân thủ bảo mật HIPAA</span>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-xs text-slate-400">© 2023 HealthManager AI. Đã đăng ký bản quyền.</p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;