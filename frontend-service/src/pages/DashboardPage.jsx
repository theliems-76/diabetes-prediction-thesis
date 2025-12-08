import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const DashboardPage = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user')) || { name: 'User' };

    // State lưu 8 chỉ số sức khỏe
    const [formData, setFormData] = useState({
        pregnancies: 0,
        glucose: 0,
        blood_pressure: 0,
        skin_thickness: 0,
        insulin: 0,
        bmi: 0,
        dpf: 0,
        age: 0
    });

    const [prediction, setPrediction] = useState(null); // Lưu kết quả trả về

    // Xử lý khi nhập liệu
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: parseFloat(e.target.value) || 0
        });
    };
    // Hàm kiểm tra dữ liệu đầu vào
    const validateForm = () => {
        const { 
            pregnancies, glucose, blood_pressure, 
            skin_thickness, insulin, bmi, dpf, age 
        } = formData;

        // 1. Kiểm tra số âm chung
        if (
            pregnancies < 0 || glucose < 0 || blood_pressure < 0 || 
            skin_thickness < 0 || insulin < 0 || bmi < 0 || dpf < 0 || age < 0
        ) {
            toast.warning("Các chỉ số không được là số âm!");
            return false;
        }

        // 2. Kiểm tra các chỉ số bắt buộc phải > 0 (Người sống không thể = 0)
        if (glucose === 0 || blood_pressure === 0 || bmi === 0 || age === 0) {
            toast.warning("Glucose, Huyết áp, BMI và Tuổi phải lớn hơn 0!");
            return false;
        }

        // 3. Kiểm tra logic vô lý (Ví dụ tuổi quá cao)
        if (age > 120) {
            toast.warning("Tuổi không hợp lệ (quá cao)!");
            return false;
        }

        return true;
    };

    // Gọi API Dự đoán
    const handlePredict = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        try {
            const res = await axiosClient.post('/metrics', formData);
            
            // Backend trả về: { message, data: { prediction_result, prediction_probability, ... } }
            // Lưu ý: Cần kiểm tra lại cấu trúc trả về chính xác từ Backend của bạn
            const resultData = res.data.data; 
            
            setPrediction({
                result: resultData.prediction_result, // 1 hoặc 0
                prob: resultData.prediction_probability
            });
            
            toast.success("Dự đoán thành công!");
        } catch (error) {
            toast.error("Lỗi khi dự đoán: " + error.message);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="dashboard-container">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <h2>Xin chào, {user.name} 👋</h2>
                <button className="secondary" style={{width: 'auto'}} onClick={handleLogout}>Đăng xuất</button>
            </div>

            <h3>🩺 Dự đoán Nguy cơ Tiểu đường</h3>
            
            <form onSubmit={handlePredict}>
                <div className="grid-form">
                    <div>
                        <label>Số lần mang thai:</label>
                        <input name="pregnancies" type="number" onChange={handleChange} />
                    </div>
                    <div>
                        <label>Glucose (mg/dL):</label>
                        <input name="glucose" type="number" onChange={handleChange} />
                    </div>
                    <div>
                        <label>Huyết áp (mm Hg):</label>
                        <input name="blood_pressure" type="number" onChange={handleChange} />
                    </div>
                    <div>
                        <label>Độ dày da (mm):</label>
                        <input name="skin_thickness" type="number" onChange={handleChange} />
                    </div>
                    <div>
                        <label>Insulin (mu U/ml):</label>
                        <input name="insulin" type="number" onChange={handleChange} />
                    </div>
                    <div>
                        <label>BMI:</label>
                        <input name="bmi" type="number" step="0.1" onChange={handleChange} />
                    </div>
                    <div>
                        <label>Diabetes Pedigree Function:</label>
                        <input name="dpf" type="number" step="0.001" onChange={handleChange} />
                    </div>
                    <div>
                        <label>Tuổi:</label>
                        <input name="age" type="number" onChange={handleChange} />
                    </div>
                </div>
                <button type="submit">🔍 PHÂN TÍCH NGAY</button>
            </form>

            {/* Hiển thị Kết quả */}
            {prediction && (
                <div className={`result-box ${prediction.result === 1 ? 'danger' : 'safe'}`}>
                    {prediction.result === 1 ? (
                        <div>
                            ⚠️ CẢNH BÁO: NGUY CƠ CAO <br/>
                            <small>Xác suất: {(prediction.prob * 100).toFixed(2)}%</small>
                        </div>
                    ) : (
                        <div>
                            ✅ AN TOÀN: NGUY CƠ THẤP <br/>
                            <small>Xác suất: {(prediction.prob * 100).toFixed(2)}%</small>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DashboardPage;