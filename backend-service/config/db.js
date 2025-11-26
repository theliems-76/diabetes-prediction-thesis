const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
        logging: false, // Tắt log SQL dài dòng
        timezone: '+07:00' // Giờ Việt Nam
    }
);

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ [DATABASE] Kết nối MySQL thành công!');
    } catch (error) {
        console.error('❌ [DATABASE] Kết nối thất bại:', error);
    }
};

module.exports = { sequelize, connectDB };