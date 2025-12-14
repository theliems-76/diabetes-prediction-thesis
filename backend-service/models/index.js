const { sequelize } = require('../config/db');
const User = require('./User');
const HealthMetric = require('./HealthMetric');
const Role = require('./Role');

// 1. Quan hệ 1-N (User - HealthMetric)
User.hasMany(HealthMetric, { foreignKey: 'user_id', as: 'metrics' });
HealthMetric.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// 2. Quan hệ N-N (User - Role)
// QUAN TRỌNG: Định nghĩa chính xác để Sequelize tự động tạo các hàm mixin (addRole, getRoles...)
User.belongsToMany(Role, { 
    through: 'user_roles', 
    foreignKey: 'user_id', 
    otherKey: 'role_id',
    as: 'roles' // Alias này cực kỳ quan trọng
});

Role.belongsToMany(User, { 
    through: 'user_roles', 
    foreignKey: 'role_id', 
    otherKey: 'user_id',
    as: 'users'
});

module.exports = {
    User,
    HealthMetric,
    Role,
    sequelize
};