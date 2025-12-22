const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
    user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    full_name: {
        type: DataTypes.STRING(100)
    },
    age: {
        type: DataTypes.INTEGER
    },
     avatar: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
}, {
    tableName: 'users', // Tên bảng trong MySQL
    timestamps: true,   // Tự động quản lý created_at, updated_at
    createdAt: 'created_at', // Map created_at của Sequelize sang cột created_at của mình
    updatedAt: false         // Tắt updated_at nếu bảng SQL không có
});

module.exports = User;