const { User, Role } = require('../models');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
// 1. Lấy thông tin user hiện tại (bao gồm cả Role)
exports.getMe = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.userId, {
            attributes: { exclude: ['password_hash'] }, // Không trả về mật khẩu
            include: [{
                model: Role,
                as: 'roles',
                through: { attributes: [] }
            }]
        });
        if (!user) return res.status(404).json({ error: 'User not found' });
        
        // Format lại dữ liệu trả về
        const userData = user.toJSON();
        userData.roles = userData.roles ? userData.roles.map(r => r.role_name) : [];
        
        // Xử lý đường dẫn ảnh (thêm URL server vào trước)
        if (userData.avatar) {
            userData.avatar = `${req.protocol}://${req.get('host')}/uploads/${userData.avatar}`;
        }

        res.json(userData);
    } catch (error) {
        res.status(500).json({ error: 'Lỗi server' });
    }
};

// 2. Cập nhật thông tin (Tên, Tuổi)
exports.updateMe = async (req, res) => {
    try {
        const { full_name, age } = req.body;
        await User.update(
            { full_name, age },
            { where: { user_id: req.user.userId } }
        );
        res.json({ message: 'Cập nhật thành công' });
    } catch (error) {
        res.status(500).json({ error: 'Lỗi cập nhật' });
    }
};

// 3. Upload Avatar
exports.uploadAvatar = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Vui lòng chọn file ảnh' });
        }

        // Lưu tên file vào Database
        const filename = req.file.filename;
        await User.update(
            { avatar: filename },
            { where: { user_id: req.user.userId } }
        );

        // Trả về URL đầy đủ của ảnh mới
        const avatarUrl = `${req.protocol}://${req.get('host')}/uploads/${filename}`;
        res.json({ message: 'Upload ảnh thành công', avatar: avatarUrl });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Lỗi upload ảnh' });
    }
};
// 4. Đổi mật khẩu (THÊM MỚI)
exports.changePassword = async (req, res) => {
    try {
        const { current_password, new_password } = req.body;
        const userId = req.user.userId;

        // 1. Validate đầu vào
        if (!current_password || !new_password) {
            return res.status(400).json({ error: 'Vui lòng nhập đủ mật khẩu cũ và mới' });
        }

        if (new_password.length < 6) {
            return res.status(400).json({ error: 'Mật khẩu mới phải có ít nhất 6 ký tự' });
        }

        // 2. Lấy thông tin user từ DB (cần lấy password_hash để so sánh)
        const user = await User.findByPk(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });

        // 3. Kiểm tra mật khẩu cũ có đúng không
        const isMatch = await bcrypt.compare(current_password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json({ error: 'Mật khẩu hiện tại không đúng' });
        }

        // 4. Mã hóa mật khẩu mới
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(new_password, salt);

        // 5. Cập nhật vào DB
        await User.update(
            { password_hash: hashedPassword },
            { where: { user_id: userId } }
        );

        res.json({ message: 'Đổi mật khẩu thành công' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Lỗi khi đổi mật khẩu' });
    }
};