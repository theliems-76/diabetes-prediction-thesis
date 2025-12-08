const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // 1. Lấy token từ header (Authorization: Bearer <token>)
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1]; // Lấy phần sau chữ Bearer

    if (!token) {
        return res.status(401).json({ error: 'Truy cập bị từ chối. Vui lòng đăng nhập!' });
    }

    try {
        // 2. Giải mã token
        // 'KHOA_LUAN_SECRET_KEY' phải khớp với lúc bạn tạo token ở authController
        // Tốt nhất nên đưa string này vào file .env
        const verified = jwt.verify(token, 'KHOA_LUAN_SECRET_KEY'); 
        
        // 3. Lưu thông tin user vào biến req để dùng ở bước sau
        req.user = verified; 
        next(); // Cho phép đi tiếp
    } catch (err) {
        res.status(400).json({ error: 'Token không hợp lệ' });
    }
};