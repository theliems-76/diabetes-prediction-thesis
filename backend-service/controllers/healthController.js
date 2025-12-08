const { HealthMetric, User } = require('../models');
const axios = require('axios');
require('dotenv').config();

// 1. Gửi chỉ số & Nhận dự đoán
exports.createMetric = async (req, res) => {
    try {
        const { 
            pregnancies, glucose, blood_pressure, 
            skin_thickness, insulin, bmi, dpf, age 
        } = req.body;

        // --- BẮT ĐẦU VALIDATION ---
        // 1. Kiểm tra dữ liệu thiếu
        if (glucose === undefined || bmi === undefined || age === undefined) {
             return res.status(400).json({ error: 'Thiếu thông tin chỉ số sức khỏe' });
        }

        // 2. Kiểm tra số âm
        if (pregnancies < 0 || glucose < 0 || blood_pressure < 0 || 
            skin_thickness < 0 || insulin < 0 || bmi < 0 || dpf < 0 || age < 0) {
            return res.status(400).json({ error: 'Chỉ số sức khỏe không được âm' });
        }

        // 3. Kiểm tra các chỉ số sinh tồn (Glucose, BP, BMI, Age không thể bằng 0)
        if (glucose === 0 || blood_pressure === 0 || bmi === 0 || age === 0) {
            return res.status(400).json({ error: 'Glucose, Huyết áp, BMI và Tuổi phải > 0' });
        }
        // --- KẾT THÚC VALIDATION ---

        // Lấy user_id từ token (do middleware đã giải mã)
        const userId = req.user.userId;

        // --- BƯỚC QUAN TRỌNG: GỌI ML SERVICE ---
        // Chuẩn bị dữ liệu để gửi sang Python
        const mlData = {
            Pregnancies: pregnancies,
            Glucose: glucose,
            BloodPressure: blood_pressure,
            SkinThickness: skin_thickness,
            Insulin: insulin,
            BMI: bmi,
            DiabetesPedigreeFunction: dpf,
            Age: age
        };

        // Gọi API của FastAPI
        // Đảm bảo URL này đúng với ML Service đang chạy
        const mlResponse = await axios.post(process.env.ML_SERVICE_URL || 'http://127.0.0.1:8000/predict', mlData);
        
        const { prediction, probability } = mlResponse.data;

        // --- LƯU VÀO DATABASE ---
        const newMetric = await HealthMetric.create({
            user_id: userId,
            pregnancies, glucose, blood_pressure, 
            skin_thickness, insulin, bmi, dpf,
            prediction_result: prediction,       // 1 hoặc 0
            prediction_probability: probability // Ví dụ: 0.8543
        });

        res.status(201).json({
            message: 'Dự đoán thành công!',
            data: newMetric
        });

    } catch (error) {
        console.error("Lỗi:", error.message);
        res.status(500).json({ error: 'Lỗi khi xử lý dự đoán' });
    }
};

// 2. Lấy lịch sử đo
exports.getHistory = async (req, res) => {
    try {
        const userId = req.user.userId;
        
        // Tìm tất cả bản ghi của user này, sắp xếp mới nhất lên đầu
        const history = await HealthMetric.findAll({
            where: { user_id: userId },
            order: [['recorded_at', 'DESC']]
        });

        res.json(history);
    } catch (error) {
        res.status(500).json({ error: 'Lỗi lấy lịch sử' });
    }
};