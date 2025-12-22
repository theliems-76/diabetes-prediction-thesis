import React, { useState } from 'react';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const PredictionPage = () => {
    const [formData, setFormData] = useState({
        pregnancies: '', glucose: '', blood_pressure: '', skin_thickness: '',
        insulin: '', bmi: '', dpf: '', age: ''
    });
    const [prediction, setPrediction] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateForm = (data) => {
        const { glucose, bmi, age } = data;
        if (!glucose || !bmi || !age) {
            toast.warning("Vui lòng nhập Glucose, BMI và Tuổi!");
            return false;
        }
        if (data.pregnancies < 0 || data.skin_thickness < 0 || data.insulin < 0 || data.dpf < 0) {
            toast.warning("Chỉ số không được âm!");
            return false;
        }
        return true;
    };

    const handlePredict = async (e) => {
        e.preventDefault();
        
        const numericData = {
            pregnancies: parseFloat(formData.pregnancies) || 0,
            glucose: parseFloat(formData.glucose) || 0,
            blood_pressure: parseFloat(formData.blood_pressure) || 0,
            skin_thickness: parseFloat(formData.skin_thickness) || 0,
            insulin: parseFloat(formData.insulin) || 0,
            bmi: parseFloat(formData.bmi) || 0,
            dpf: parseFloat(formData.dpf) || 0,
            age: parseFloat(formData.age) || 0,
        };

        if (!validateForm(numericData)) return;

        setIsLoading(true);
        try {
            const res = await axiosClient.post('/metrics', numericData);
            setPrediction({
                result: res.data.data.prediction_result,
                prob: res.data.data.prediction_probability
            });
            toast.success("Phân tích hoàn tất!");
        } catch (error) {
            toast.error("Lỗi: " + (error.response?.data?.error || error.message));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="mx-auto w-full max-w-5xl p-6 lg:p-10 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Phân tích dự đoán</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-2xl">Nhập các chỉ số chẩn đoán. AI sẽ ước tính xác suất khởi phát bệnh tiểu đường.</p>
            </div>

            {/* FORM CARD */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:shadow-none">
                <form onSubmit={handlePredict} className="flex flex-col gap-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        {/* Input Helper Component */}
                        <InputGroup label="Số lần mang thai" icon="child_care" name="pregnancies" val={formData.pregnancies} onChange={handleChange} placeholder="0" />
                        <InputGroup label="Glucose (mg/dL)" icon="water_drop" name="glucose" val={formData.glucose} onChange={handleChange} placeholder="VD: 120" required />
                        <InputGroup label="Huyết áp (mm Hg)" icon="monitor_heart" name="blood_pressure" val={formData.blood_pressure} onChange={handleChange} placeholder="VD: 70" />
                        <InputGroup label="Độ dày da (mm)" icon="layers" name="skin_thickness" val={formData.skin_thickness} onChange={handleChange} placeholder="VD: 20" />
                        <InputGroup label="Insulin (mu U/ml)" icon="vaccines" name="insulin" val={formData.insulin} onChange={handleChange} placeholder="VD: 79" />
                        <InputGroup label="BMI (kg/m²)" icon="monitor_weight" name="bmi" val={formData.bmi} onChange={handleChange} step="0.1" placeholder="VD: 25.5" required />
                        <InputGroup label="Diabetes Pedigree Function" icon="account_tree" name="dpf" val={formData.dpf} onChange={handleChange} step="0.001" placeholder="VD: 0.5" />
                        <InputGroup label="Tuổi (năm)" icon="calendar_month" name="age" val={formData.age} onChange={handleChange} placeholder="VD: 30" required />
                    </div>

                    <div className="flex items-center justify-end pt-4 border-t border-slate-100 dark:border-slate-700">
                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="group relative flex w-full md:w-auto min-w-[200px] justify-center items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-sky-500 hover:shadow-primary/40 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 dark:focus:ring-offset-slate-900"
                        >
                            <span>{isLoading ? "Đang phân tích..." : "Phân tích rủi ro"}</span>
                            {!isLoading && <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>}
                            {isLoading && (
                                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" fill="currentColor"></path>
                                </svg>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* RESULT CARD */}
            {prediction && (
                <div className={`relative overflow-hidden rounded-2xl bg-white p-1 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700 animate-fade-in-up`}>
                    <div className={`absolute left-0 top-0 h-full w-2 ${prediction.result === 1 ? 'bg-red-500' : 'bg-green-500'}`}></div>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 pl-8">
                        <div className="flex items-start gap-4">
                            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${prediction.result === 1 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                <span className="material-symbols-outlined text-[32px]">
                                    {prediction.result === 1 ? 'warning' : 'check_circle'}
                                </span>
                            </div>
                            <div className="flex flex-col">
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                                    {prediction.result === 1 ? 'Phát hiện Rủi ro Cao' : 'Rủi ro Thấp - An toàn'}
                                </h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    {prediction.result === 1 
                                        ? 'Các chỉ số cho thấy nguy cơ mắc tiểu đường loại 2. Vui lòng tham khảo ý kiến bác sĩ.' 
                                        : 'Các chỉ số sức khỏe của bạn đang ở mức ổn định.'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                            <div className="flex flex-col items-end">
                                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Xác suất</span>
                                <span className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                                    {(prediction.prob * 100).toFixed(1)}%
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Component con để render Input cho gọn code
const InputGroup = ({ label, icon, name, val, onChange, placeholder, type="number", step, required }) => (
    <div className="group flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="relative transition-all duration-200 focus-within:scale-[1.01]">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400 group-focus-within:text-primary">
                <span className="material-symbols-outlined">{icon}</span>
            </div>
            <input 
                className="block w-full rounded-xl border border-slate-200 bg-slate-50 p-3 pl-11 text-sm font-medium text-slate-900 placeholder-slate-400 shadow-sm focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-900/50 dark:text-white dark:placeholder-slate-500 dark:focus:border-primary transition-colors"
                type={type} name={name} value={val} onChange={onChange} placeholder={placeholder} step={step}
            />
        </div>
    </div>
);

export default PredictionPage;