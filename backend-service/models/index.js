const { sequelize } = require('../config/db');
const User = require('./User');
const HealthMetric = require('./HealthMetric');

// Thiết lập quan hệ: Một User có nhiều HealthMetric
User.hasMany(HealthMetric, { foreignKey: 'user_id', as: 'metrics' });
HealthMetric.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = {
    User,
    HealthMetric,
    sequelize
};