const { User, Role, sequelize } = require('../models'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Helper: Hàm tạo token để tái sử dụng
const generateToken = (user, roleNames) => {
    return jwt.sign(
        { userId: user.user_id, email: user.email, roles: roleNames }, 
        process.env.JWT_SECRET || 'KHOA_LUAN_SECRET_KEY', 
        { expiresIn: '1d' }
    );
};

// --- LOGIC ĐĂNG KÝ ---
exports.register = async (req, res) => {
    // Sử dụng Managed Transaction (tự động commit/rollback) giúp code gọn hơn
    try {
        await sequelize.transaction(async (t) => {
            const { email, password, full_name, age } = req.body;

            // 1. Validation
            const existingUser = await User.findOne({ where: { email }, transaction: t });
            if (existingUser) {
                // Ném lỗi để nhảy xuống catch, transaction tự rollback
                throw new Error('EMAIL_EXISTS'); 
            }

            // 2. Hashing Password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            // 3. Create User
            const newUser = await User.create({
                email,
                password_hash: hashedPassword,
                full_name,
                age
            }, { transaction: t });

            // 4. Assign Role (Clean way)
            // Tìm role PATIENT (ID=1) hoặc tìm theo tên để an toàn hơn
            const patientRole = await Role.findByPk(1, { transaction: t });
            
            if (patientRole) {
                // Hàm này tồn tại nhờ cấu hình models/index.js đúng
                await newUser.addRole(patientRole, { transaction: t }); 
            } else {
                throw new Error('ROLE_NOT_FOUND');
            }

            return res.status(201).json({ 
                message: 'Đăng ký thành công!', 
                userId: newUser.user_id 
            });
        });

    } catch (error) {
        console.error("Register Error:", error.message);
        
        // Xử lý lỗi trả về client cho thân thiện
        if (error.message === 'EMAIL_EXISTS') {
            return res.status(400).json({ error: 'Email này đã được sử dụng!' });
        }
        res.status(500).json({ error: 'Lỗi Server khi đăng ký' });
    }
};

// --- LOGIC ĐĂNG NHẬP ---
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find User & Eager Load Roles
        // Dùng include để tối ưu truy vấn (chỉ 1 query DB)
        const user = await User.findOne({ 
            where: { email },
            include: [{
                model: Role,
                as: 'roles', 
                through: { attributes: [] } // Không lấy dữ liệu bảng trung gian
            }]
        });

        // 2. Verify User & Password
        if (!user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
        }

        // 3. Prepare Response Data
        const roleNames = user.roles ? user.roles.map(r => r.role_name) : [];
        const token = generateToken(user, roleNames);

        res.json({
            message: 'Đăng nhập thành công',
            token,
            user: {
                id: user.user_id,
                name: user.full_name,
                email: user.email,
                roles: roleNames
            }
        });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ error: 'Lỗi Server khi đăng nhập' });
    }
};