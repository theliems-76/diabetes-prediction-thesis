import React, { useState } from 'react';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

const PredictionPage = () => {
    // 1. SỬA: Khởi tạo giá trị là chuỗi rỗng '' thay vì số 0
    // Để ô input trống khi mới vào trang
    const [formData, setFormData] = useState({
        pregnancies: '',
        glucose: '',
        blood_pressure: '',
        skin_thickness: '',
        insulin: '',
        bmi: '',
        dpf: '',
        age: ''
    });

    const [prediction, setPrediction] = useState(null);

    // 2. SỬA: Hàm handleChange giữ nguyên giá trị nhập (không ép kiểu ngay)
    // Để người dùng có thể xóa trắng ô input hoặc nhập số thập phân (ví dụ "25.")
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value // Giữ nguyên string từ input
        });
    };

    // Helper: Chuyển đổi data từ String sang Number để xử lý logic
    const getNumericFormData = () => {
        return {
            pregnancies: parseFloat(formData.pregnancies) || 0,
            glucose: parseFloat(formData.glucose) || 0,
            blood_pressure: parseFloat(formData.blood_pressure) || 0,
            skin_thickness: parseFloat(formData.skin_thickness) || 0,
            insulin: parseFloat(formData.insulin) || 0,
            bmi: parseFloat(formData.bmi) || 0,
            dpf: parseFloat(formData.dpf) || 0,
            age: parseFloat(formData.age) || 0,
        };
    };

    // 3. Hàm kiểm tra dữ liệu (Sử dụng dữ liệu đã chuyển sang số)
    const validateForm = (data) => {
        const { 
            pregnancies, glucose, blood_pressure, 
            skin_thickness, insulin, bmi, dpf, age 
        } = data;

        // Kiểm tra nếu người dùng để trống (trường hợp chưa nhập gì)
        // Chúng ta kiểm tra trên state gốc (formData) xem có rỗng không
        if (formData.glucose === '' || formData.bmi === '' || formData.age === '') {
             toast.warning("Vui lòng nhập đầy đủ các chỉ số quan trọng!");
             return false;
        }

        // Kiểm tra số âm
        if (
            pregnancies < 0 || glucose < 0 || blood_pressure < 0 || 
            skin_thickness < 0 || insulin < 0 || bmi < 0 || dpf < 0 || age < 0
        ) {
            toast.warning("Các chỉ số không được là số âm!");
            return false;
        }

        // Kiểm tra các chỉ số sinh tồn bắt buộc > 0
        if (glucose === 0 || blood_pressure === 0 || bmi === 0 || age === 0) {
            toast.warning("Glucose, Huyết áp, BMI và Tuổi phải lớn hơn 0!");
            return false;
        }

        if (age > 120) {
            toast.warning("Tuổi không hợp lệ (quá cao)!");
            return false;
        }

        return true;
    };

    // 4. Hàm xử lý khi bấm nút Dự đoán
    const handlePredict = async (e) => {
        e.preventDefault();
        
        // Chuyển đổi dữ liệu sang số trước khi xử lý
        const numericData = getNumericFormData();

        // Gọi hàm validate với dữ liệu số
        if (!validateForm(numericData)) return;

        try {
            // Gửi dữ liệu số lên Backend
            const res = await axiosClient.post('/metrics', numericData);
            
            const resultData = res.data.data;
            
            setPrediction({
                result: resultData.prediction_result,
                prob: resultData.prediction_probability
            });
            
            toast.success("Dự đoán thành công!");
        } catch (error) {
            const errorMsg = error.response?.data?.error || error.message;
            toast.error("Lỗi khi dự đoán: " + errorMsg);
        }
    };

    return (
        <div className="page-card">
            <h2 className="page-title">🩺 Nhập chỉ số sức khỏe</h2>
            
            <form onSubmit={handlePredict}>
                <div className="grid-form">
                    {/* Hàng 1 */}
                    <div>
                        <label>Số lần mang thai:</label>
                        <input 
                            name="pregnancies" type="number" placeholder="0"
                            value={formData.pregnancies} onChange={handleChange} 
                        />
                    </div>
                    <div>
                        <label>Glucose (mg/dL) <span style={{color:'red'}}>*</span>:</label>
                        <input 
                            name="glucose" type="number" placeholder="VD: 120"
                            value={formData.glucose} onChange={handleChange} 
                        />
                    </div>

                    {/* Hàng 2 */}
                    <div>
                        <label>Huyết áp (mm Hg) <span style={{color:'red'}}>*</span>:</label>
                        <input 
                            name="blood_pressure" type="number" placeholder="VD: 70"
                            value={formData.blood_pressure} onChange={handleChange} 
                        />
                    </div>
                    <div>
                        <label>Độ dày da (mm):</label>
                        <input 
                            name="skin_thickness" type="number" placeholder="VD: 20"
                            value={formData.skin_thickness} onChange={handleChange} 
                        />
                    </div>

                    {/* Hàng 3 */}
                    <div>
                        <label>Insulin (mu U/ml):</label>
                        <input 
                            name="insulin" type="number" placeholder="VD: 79"
                            value={formData.insulin} onChange={handleChange} 
                        />
                    </div>
                    <div>
                        <label>BMI (kg/m²) <span style={{color:'red'}}>*</span>:</label>
                        <input 
                            name="bmi" type="number" step="0.1" placeholder="VD: 25.5"
                            value={formData.bmi} onChange={handleChange} 
                        />
                    </div>

                    {/* Hàng 4 */}
                    <div>
                        <label>Diabetes Pedigree Function:</label>
                        <input 
                            name="dpf" type="number" step="0.001" placeholder="VD: 0.5"
                            value={formData.dpf} onChange={handleChange} 
                        />
                    </div>
                    <div>
                        <label>Tuổi <span style={{color:'red'}}>*</span>:</label>
                        <input 
                            name="age" type="number" placeholder="VD: 30"
                            value={formData.age} onChange={handleChange} 
                        />
                    </div>
                </div>

                <button type="submit" style={{marginTop: '20px'}}>
                    🔍 PHÂN TÍCH NGAY
                </button>
            </form>

            {/* Hiển thị Kết quả nếu có */}
            {prediction && (
                <div className={`result-box ${prediction.result === 1 ? 'danger' : 'safe'}`}>
                    {prediction.result === 1 ? (
                        <div>
                            ⚠️ <strong>CẢNH BÁO: NGUY CƠ CAO</strong> <br/>
                            <small>Hệ thống dự đoán bạn có khả năng mắc tiểu đường.</small>
                            <br/>
                            <small>Xác suất: {(prediction.prob * 100).toFixed(2)}%</small>
                        </div>
                    ) : (
                        <div>
                            ✅ <strong>AN TOÀN: NGUY CƠ THẤP</strong> <br/>
                            <small>Các chỉ số của bạn đang ở mức ổn định.</small>
                            <br/>
                            <small>Xác suất: {(prediction.prob * 100).toFixed(2)}%</small>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default PredictionPage;