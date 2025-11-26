const { User } = require('../models'); // Import model User
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- LOGIC ĐĂNG KÝ ---
exports.register = async (req, res) => {
    try {
        const { email, password, full_name, age } = req.body;

        // 1. Kiểm tra xem email đã tồn tại chưa
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'Email này đã được sử dụng!' });
        }

        // 2. Mã hóa mật khẩu (Hashing) - Không bao giờ lưu password thô
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Tạo user mới
        const newUser = await User.create({
            email,
            password_hash: hashedPassword,
            full_name,
            age
        });

        res.status(201).json({ 
            message: 'Đăng ký thành công!', 
            userId: newUser.user_id 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Lỗi Server khi đăng ký' });
    }
};

// --- LOGIC ĐĂNG NHẬP ---
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Tìm user theo email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
        }

        // 2. So sánh mật khẩu nhập vào với mật khẩu đã mã hóa trong DB
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
        }

        // 3. Tạo JWT Token (Vé vào cửa)
        // Token này sẽ hết hạn sau 1 ngày (1d)
        const token = jwt.sign(
            { userId: user.user_id, email: user.email }, 
            'KHOA_LUAN_SECRET_KEY', // Thực tế nên để trong file .env
            { expiresIn: '1d' }
        );

        res.json({
            message: 'Đăng nhập thành công',
            token,
            user: {
                id: user.user_id,
                name: user.full_name,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Lỗi Server khi đăng nhập' });
    }
};