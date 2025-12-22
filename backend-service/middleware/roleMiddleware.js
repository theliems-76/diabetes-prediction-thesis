// Hàm nhận vào danh sách các role được phép (ví dụ: ['DOCTOR', 'ADMIN'])
exports.authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        // req.user được tạo ra từ authMiddleware trước đó
        if (!req.user || !req.user.roles) {
            return res.status(403).json({ error: 'Không có quyền truy cập (No roles found)' });
        }

        // Kiểm tra xem user có ít nhất 1 role nằm trong danh sách cho phép không
        const hasRole = req.user.roles.some(role => allowedRoles.includes(role));

        if (!hasRole) {
            return res.status(403).json({ error: 'Truy cập bị từ chối: Bạn không có quyền thực hiện tác vụ này.' });
        }

        next();
    };
};