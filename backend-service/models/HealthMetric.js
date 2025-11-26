const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const HealthMetric = sequelize.define('HealthMetric', {
    metric_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // user_id sẽ được tự động thêm khi thiết lập quan hệ, 
    // nhưng khai báo rõ ràng cũng tốt để tham chiếu
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    pregnancies: DataTypes.FLOAT,
    glucose: DataTypes.FLOAT,
    blood_pressure: DataTypes.FLOAT,
    skin_thickness: DataTypes.FLOAT,
    insulin: DataTypes.FLOAT,
    bmi: DataTypes.FLOAT,
    dpf: DataTypes.FLOAT,
    prediction_result: DataTypes.BOOLEAN, // 1 (True) là bị bệnh, 0 là không
    prediction_probability: DataTypes.FLOAT,
    recorded_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'health_metrics',
    timestamps: false // Bảng này mình tự quản lý recorded_at
});

module.exports = HealthMetric;