import React, { useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';
import HistoryChart from '../components/HistoryChart';
import moment from 'moment';

const HistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [stats, setStats] = useState({ total: 0, avgGlucose: 0, lastCheck: 'N/A' });

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await axiosClient.get('/metrics');
                setHistory(res.data);
                
                // Tính toán thống kê đơn giản
                if (res.data.length > 0) {
                    const total = res.data.length;
                    const avgGlu = Math.round(res.data.reduce((acc, curr) => acc + curr.glucose, 0) / total);
                    const lastDate = moment(res.data[0].recorded_at).format('DD/MM/YYYY');
                    setStats({ total, avgGlucose: avgGlu, lastCheck: lastDate });
                }
            } catch (error) {
                console.error("Lỗi tải lịch sử:", error);
            }
        };
        fetchHistory();
    }, []);

    return (
        <div className="max-w-6xl mx-auto space-y-8 p-6">
            {/* Page Heading */}
            <div className="flex flex-wrap justify-between items-end gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">
                        Lịch Sử Theo Dõi Sức Khỏe
                    </h1>
                    <p className="text-slate-500 dark:text-gray-400 text-base font-normal">
                        Theo dõi và quản lý các chỉ số sức khỏe của bạn theo thời gian.
                    </p>
                </div>
                {/* Buttons (Optional) */}
                <div className="flex gap-3">
                    <button className="flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 text-sm font-medium text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">download</span>
                        Xuất báo cáo
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
                {/* Card 1: Tổng số bản ghi */}
                <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-slate-800 p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary">
                            <span className="material-symbols-outlined">inventory_2</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Tổng số bản ghi</p>
                    </div>
                    <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight mt-2">{stats.total}</p>
                </div>

                {/* Card 2: Glucose trung bình */}
                <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-slate-800 p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary">
                            <span className="material-symbols-outlined">vital_signs</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Glucose trung bình</p>
                    </div>
                    <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight mt-2">
                        {stats.avgGlucose} <span className="text-lg text-slate-400 font-normal">mg/dL</span>
                    </p>
                </div>

                {/* Card 3: Lần khám cuối */}
                <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-slate-800 p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary">
                            <span className="material-symbols-outlined">calendar_month</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Lần khám gần nhất</p>
                    </div>
                    <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight mt-2">{stats.lastCheck}</p>
                </div>
            </div>

            {/* Chart Section */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                        <h3 className="text-slate-900 dark:text-white text-lg font-bold">Xu hướng sức khỏe</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Biểu đồ biến động chỉ số Glucose và BMI</p>
                    </div>
                </div>
                
                <div className="w-full h-[300px]">
                    {/* Tích hợp Component biểu đồ thật của chúng ta */}
                    {history.length > 0 ? (
                        <HistoryChart data={history} />
                    ) : (
                        <div className="h-full flex items-center justify-center text-slate-400">Chưa có dữ liệu để hiển thị biểu đồ</div>
                    )}
                </div>
            </div>

            {/* Data Table Section */}
            <div className="flex flex-col gap-4">
                <h3 className="text-slate-900 dark:text-white text-xl font-bold">Lịch sử chi tiết</h3>
                <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Ngày giờ</th>
                                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Glucose (mg/dL)</th>
                                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">BMI</th>
                                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Kết quả</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                {history.length > 0 ? (
                                    history.map((item) => (
                                        <tr key={item.metric_id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                            <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">
                                                {moment(item.recorded_at).format('DD/MM/YYYY')}
                                                <span className="block text-xs text-slate-400 font-normal">
                                                    {moment(item.recorded_at).format('HH:mm A')}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{item.glucose}</td>
                                            <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{item.bmi}</td>
                                            <td className="px-6 py-4">
                                                {item.prediction_result ? (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 dark:bg-red-900/20 px-3 py-1 text-xs font-semibold text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30">
                                                        <span className="size-1.5 rounded-full bg-red-500"></span>
                                                        Rủi ro cao
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30">
                                                        <span className="size-1.5 rounded-full bg-emerald-500"></span>
                                                        An toàn
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-8 text-center text-slate-500">Chưa có dữ liệu lịch sử.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HistoryPage;