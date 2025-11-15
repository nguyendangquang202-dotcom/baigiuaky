// src/pages/Dashboard.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";
import styles from "../styles/Dashboard.module.css";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <button onClick={handleLogout} className={styles.logoutButton}>
          Đăng xuất
        </button>
      </div>

      <div className={styles.welcome}>
        <h2>Chào mừng, {user?.username}!</h2>
        <div className={styles.userInfo}>
          <p>
            <strong>Họ tên:</strong> {user?.fullname}
          </p>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Số điện thoại:</strong> {user?.phone}
          </p>
          <p>
            <strong>Vai trò:</strong> {user?.role}
          </p>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Quản lý sản phẩm xe</h3>
        {/* Thêm các component quản lý sản phẩm ở đây */}
        <p>Đây là khu vực quản lý sản phẩm xe của bạn.</p>
      </div>
    </div>
  );
};

export default Dashboard;
