const express = require('express');
const router = express.Router();
const healthController = require('../controllers/healthController');
const authMiddleware = require('../middleware/authMiddleware'); // Import bảo vệ

// Bảo vệ tất cả các route bên dưới bằng authMiddleware
// Nghĩa là phải đăng nhập mới dùng được
router.use(authMiddleware); 

// POST /api/metrics - Gửi dữ liệu & Dự đoán
router.post('/', healthController.createMetric);

// GET /api/metrics - Xem lịch sử
router.get('/', healthController.getHistory);

module.exports = router;