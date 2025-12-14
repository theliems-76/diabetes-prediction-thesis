import React from 'react';

const ProfilePage = () => {
    // Lấy thông tin từ LocalStorage (hoặc gọi API /users/me nếu bạn đã làm)
    const user = JSON.parse(localStorage.getItem('user')) || {};

    return (
        <div className="page-card">
            <h2 className="page-title">Hồ sơ của tôi</h2>
            <div style={{fontSize: '1.1rem'}}>
                <p><strong>Họ và tên:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Vai trò:</strong> {user.roles ? user.roles.join(', ') : 'Bệnh nhân'}</p>
                <p><strong>ID tài khoản:</strong> {user.id}</p>
            </div>
            {/* Có thể thêm form đổi mật khẩu ở đây sau này */}
        </div>
    );
};
export default ProfilePage;