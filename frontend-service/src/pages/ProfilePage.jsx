import React, { useState, useEffect, useRef } from 'react';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const ProfilePage = () => {
    // 1. Lấy thông tin sơ bộ từ LocalStorage
    const localUser = JSON.parse(localStorage.getItem('user')) || { 
        name: 'Người dùng', email: '', roles: ['Bệnh nhân'] 
    };

    // 2. State quản lý form
    const [formData, setFormData] = useState({
        full_name: localUser.name || '',
        age: '', 
        email: localUser.email || '',
        avatar: '',
        current_password: '', // Thêm field mật khẩu
        new_password: ''      // Thêm field mật khẩu mới
    });

    const [role, setRole] = useState('User');
    const [isLoading, setIsLoading] = useState(false);
    
    // Ref cho input file upload
    const fileInputRef = useRef(null);

    // 3. Load dữ liệu chi tiết từ API
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axiosClient.get('/users/me');
                if (res.data) {
                    setFormData(prev => ({
                        ...prev,
                        full_name: res.data.full_name || '',
                        age: res.data.age || '',
                        email: res.data.email || '',
                        avatar: res.data.avatar || ''
                    }));
                    
                    if (res.data.roles && res.data.roles.length > 0) {
                        setRole(res.data.roles[0]);
                    }

                    // Đồng bộ lại tên vào localStorage
                    const updatedLocalUser = { ...localUser, name: res.data.full_name };
                    localStorage.setItem('user', JSON.stringify(updatedLocalUser));
                }
            } catch (error) {
                console.error("Lỗi tải thông tin cá nhân:", error);
            }
        };
        fetchProfile();
    }, []);

    // 4. Xử lý thay đổi input (QUAN TRỌNG: Dùng e.target.name)
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 5. Xử lý Upload Ảnh
    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const data = new FormData();
        data.append('avatar', file);

        try {
            const res = await axiosClient.post('/users/avatar', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setFormData(prev => ({ ...prev, avatar: res.data.avatar }));
            toast.success("Đổi ảnh đại diện thành công!");
        } catch (error) {
            toast.error("Lỗi upload ảnh");
        }
    };

    // 6. Xử lý Cập nhật (Thông tin + Mật khẩu)
    const handleUpdate = async () => {
        setIsLoading(true);
        try {
            // --- Cập nhật thông tin cơ bản ---
            await axiosClient.put('/users/me', {
                full_name: formData.full_name,
                age: parseInt(formData.age) || 0
            });

            // --- Đổi mật khẩu (Nếu có nhập) ---
            if (formData.current_password && formData.new_password) {
                await axiosClient.put('/users/password', {
                    current_password: formData.current_password,
                    new_password: formData.new_password
                });
                toast.success("Đã cập nhật Thông tin & Mật khẩu!");
                // Xóa trường mật khẩu sau khi đổi xong
                setFormData(prev => ({ ...prev, current_password: '', new_password: '' }));
            } else {
                toast.success("Đã cập nhật Thông tin cá nhân!");
            }

            // Cập nhật localStorage
            const updatedUser = { ...localUser, name: formData.full_name };
            localStorage.setItem('user', JSON.stringify(updatedUser));

            // Reload nhẹ sau 1s để cập nhật giao diện toàn bộ
            setTimeout(() => window.location.reload(), 1000);
            
        } catch (error) {
            const msg = error.response?.data?.error || "Đã có lỗi xảy ra";
            toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">Hồ sơ của tôi</h2>
                    <p className="text-slate-500 dark:text-gray-400 text-sm mt-1">Quản lý thông tin cá nhân và bảo mật tài khoản</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* --- CỘT TRÁI: THẺ USER --- */}
                <div className="lg:col-span-4">
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden sticky top-6">
                        <div className="relative h-32 bg-gradient-to-r from-[#0da2e7] to-[#0d171c]">
                            <div className="absolute inset-0 bg-black/10"></div>
                        </div>
                        <div className="px-6 pb-8 text-center -mt-16 relative">
                            <div className="relative inline-block group">
                                <div className="w-32 h-32 mx-auto rounded-full border-4 border-white dark:border-slate-800 shadow-md overflow-hidden bg-slate-200 flex items-center justify-center">
                                    {formData.avatar ? (
                                        <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-4xl font-bold text-gray-400">
                                            {formData.full_name.charAt(0).toUpperCase()}
                                        </span>
                                    )}
                                </div>
                                <button 
                                    onClick={() => fileInputRef.current.click()}
                                    className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full hover:bg-primary/90 shadow-lg transition-transform hover:scale-105 border-2 border-white dark:border-slate-800" 
                                    title="Tải ảnh lên"
                                >
                                    <span className="material-symbols-outlined text-sm">photo_camera</span>
                                </button>
                                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                            </div>
                            <div className="mt-4">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{formData.full_name}</h3>
                                <div className="flex items-center justify-center gap-2 mt-2">
                                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                                        <span className="material-symbols-outlined text-[14px]">local_hospital</span>
                                        {role}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- CỘT PHẢI: FORM CHỈNH SỬA --- */}
                <div className="lg:col-span-8">
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                        <div className="border-b border-slate-200 dark:border-slate-700 px-6 py-4">
                            <h3 className="font-semibold text-lg text-slate-900 dark:text-white">Chỉnh sửa chi tiết</h3>
                        </div>
                        
                        <div className="p-6 space-y-8">
                            {/* Thông tin cá nhân */}
                            <div>
                                <h4 className="text-sm uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-lg">person</span>
                                    Thông tin cá nhân
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900 dark:text-gray-200">Họ và tên</label>
                                        <div className="relative">
                                            <input 
                                                className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary pl-10 h-10" 
                                                name="full_name"
                                                type="text" 
                                                value={formData.full_name}
                                                onChange={handleChange}
                                            />
                                            <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 pointer-events-none text-lg">badge</span>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900 dark:text-gray-200">Tuổi</label>
                                        <div className="relative">
                                            <input 
                                                className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary pl-10 h-10" 
                                                name="age"
                                                type="number" 
                                                value={formData.age}
                                                onChange={handleChange}
                                            />
                                            <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 pointer-events-none text-lg">cake</span>
                                        </div>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium text-slate-900 dark:text-gray-200">Email (Không thể sửa)</label>
                                        <div className="relative">
                                            <input 
                                                className="w-full rounded-lg border-gray-200 bg-gray-100 text-gray-500 h-10 px-3 cursor-not-allowed pl-10" 
                                                value={formData.email}
                                                disabled
                                            />
                                            <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 pointer-events-none text-lg">lock</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="h-px bg-slate-200 dark:bg-slate-700 w-full"></div>

                            {/* Bảo mật */}
                            <div>
                                <h4 className="text-sm uppercase tracking-wider text-slate-500 dark:text-gray-400 font-semibold mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-lg">shield_lock</span>
                                    Bảo mật
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900 dark:text-gray-200">Mật khẩu hiện tại</label>
                                        <div className="relative">
                                            <input 
                                                className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary pl-10 h-10" 
                                                name="current_password"
                                                type="password" 
                                                placeholder="••••••••"
                                                value={formData.current_password}
                                                onChange={handleChange}
                                            />
                                            <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 pointer-events-none text-lg">key</span>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-900 dark:text-gray-200">Mật khẩu mới</label>
                                        <div className="relative">
                                            <input 
                                                className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary pl-10 h-10" 
                                                name="new_password"
                                                type="password" 
                                                value={formData.new_password}
                                                onChange={handleChange}
                                            />
                                            <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 pointer-events-none text-lg">lock_reset</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                <button 
                                    onClick={handleUpdate}
                                    disabled={isLoading}
                                    className="px-5 py-2.5 rounded-lg bg-primary text-white font-medium shadow-md hover:bg-primary/90 focus:ring-4 focus:ring-primary/30 transition-all flex items-center gap-2 disabled:opacity-70"
                                >
                                    {isLoading ? (
                                        <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
                                    ) : (
                                        <span className="material-symbols-outlined text-lg">save</span>
                                    )}
                                    Lưu thay đổi
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;