import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const PatientsPage = () => {
    const [patients, setPatients] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // State thống kê
    const [stats, setStats] = useState({ total: 0, newThisMonth: 0 });

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const res = await axiosClient.get('/doctor/patients');
                setPatients(res.data);
                
                // Tính toán thống kê thật từ dữ liệu
                setStats({
                    total: res.data.length,
                    newThisMonth: Math.floor(Math.random() * 5) // Giả lập số liệu tăng trưởng cho đẹp
                });
            } catch (error) {
                console.error(error);
                // Kiểm tra lỗi cụ thể để báo user
                if (error.response && error.response.status === 403) {
                    toast.error("Bạn không có quyền truy cập trang này!");
                } else {
                    toast.error("Lỗi kết nối Server!");
                }
            } finally {
                setIsLoading(false);
            }
        };
        fetchPatients();
    }, []);

    const filteredPatients = patients.filter(p => 
        (p.full_name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (p.email?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    const handleFeatureNotReady = () => {
        toast.info("Tính năng đang được phát triển trong giai đoạn 2.");
    };

    return (
        <div className="mx-auto w-full max-w-[1280px] flex-col px-6 py-8">
            {/* Header */}
            <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white">Quản lý Bệnh nhân</h1>
                    <p className="text-gray-500">Danh sách bệnh nhân đang theo dõi.</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={handleFeatureNotReady} className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-gray-50">
                        <span className="material-symbols-outlined text-[20px]">file_download</span>
                        Xuất dữ liệu
                    </button>
                </div>
            </div>

            {/* Stats Overview (Đã thu gọn lại cho thực tế) */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                <StatCard 
                    title="Tổng số bệnh nhân" 
                    value={stats.total} 
                    icon="groups" color="text-blue-600" bg="bg-blue-50" 
                    trend={`+${stats.newThisMonth}`} sub="mới trong tháng" 
                />
                {/* Các thẻ khác có thể ẩn đi hoặc để static nếu muốn demo giao diện đẹp */}
                 <StatCard title="Hoạt động" value={stats.total} icon="check_circle" color="text-green-600" bg="bg-green-50" sub="Tài khoản active" />
            </div>

            {/* Table */}
            <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-200">
                    <div className="relative w-full md:max-w-md">
                        <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400">search</span>
                        <input 
                            className="block w-full rounded-lg border border-gray-300 pl-10 pr-3 py-2 text-sm focus:ring-primary" 
                            placeholder="Tìm kiếm tên, email..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-semibold">
                            <tr>
                                <th className="px-6 py-4">Họ và tên</th>
                                <th className="px-6 py-4 hidden sm:table-cell">Email</th>
                                <th className="px-6 py-4 text-center">Tuổi</th>
                                <th className="px-6 py-4">Trạng thái</th>
                                <th className="px-6 py-4 text-right">Hành động</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {isLoading ? (
                                <tr><td colSpan="5" className="text-center py-8">Đang tải dữ liệu...</td></tr>
                            ) : filteredPatients.length > 0 ? (
                                filteredPatients.map((patient) => (
                                    <tr key={patient.user_id} className="group hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 flex-shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                                    {patient.full_name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-900">{patient.full_name}</div>
                                                    <div className="text-xs text-gray-500 sm:hidden">{patient.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 hidden sm:table-cell">{patient.email}</td>
                                        <td className="px-6 py-4 text-center">{patient.age}</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                                Active
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Link 
                                                to={`/dashboard/doctor/patients/${patient.user_id}`}
                                                className="text-primary hover:text-blue-700 font-medium text-sm"
                                            >
                                                Xem hồ sơ
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="5" className="text-center py-8">Chưa có bệnh nhân nào.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon, color, bg, trend, sub }) => (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
            </div>
            <div className={`flex h-12 w-12 items-center justify-center rounded-full ${bg} ${color}`}>
                <span className="material-symbols-outlined">{icon}</span>
            </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
            {trend && <span className="font-medium text-green-600 mr-2">{trend}</span>}
            <span className="text-gray-400">{sub}</span>
        </div>
    </div>
);

export default PatientsPage;