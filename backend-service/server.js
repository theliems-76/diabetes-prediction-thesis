const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const { sequelize } = require('./models');
require('dotenv').config();

// Import Routes
const authRoutes = require('./routes/authRoutes'); // <-- THÊM DÒNG NÀY
const healthRoutes = require('./routes/healthRoutes'); 
const app = express();
const path = require('path');
const doctorRoutes = require('./routes/doctorRoutes');
app.use(cors());
app.use(express.json());

connectDB();

sequelize.sync({ alter: true })
    .then(() => console.log('✅ [DATABASE] Đã đồng bộ Models và Tables thành công!'))
    .catch((err) => console.error('❌ [DATABASE] Lỗi đồng bộ:', err));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
const userRoutes = require('./routes/userRoutes'); // Import User Routes
app.use('/api/users', userRoutes); // Đăng ký route
// --- Routes ---
app.use('/api/auth', authRoutes); // <-- THÊM DÒNG NÀY (Tiền tố là /api/auth)
app.use('/api/metrics', healthRoutes);
app.use('/api/doctor', doctorRoutes);
app.get('/', (req, res) => {
    res.send('Backend Service is Running...');
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Backend chạy tại http://localhost:${PORT}`);
});