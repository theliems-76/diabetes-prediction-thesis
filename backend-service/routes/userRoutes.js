const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');

// Cấu hình nơi lưu file và tên file
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Lưu vào thư mục uploads
    },
    filename: (req, file, cb) => {
        // Đặt tên file: user_id + timestamp + đuôi file (jpg/png)
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'avatar-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Tất cả route dưới đây đều cần đăng nhập
router.use(authMiddleware);

router.get('/me', userController.getMe);
router.put('/me', userController.updateMe);
// Route upload: nhận 1 file có key là 'avatar'
router.post('/avatar', upload.single('avatar'), userController.uploadAvatar);
router.put('/password', userController.changePassword);
module.exports = router;