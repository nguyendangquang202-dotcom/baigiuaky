import React from "react";
import { Link } from "react-router-dom";
import styles from "../styles/Navbar.module.css";

const Navbar: React.FC = () => {
  // Lấy thông tin user từ localStorage
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>🚗 AutoWorld</div>

      <ul className={styles.navLinks}>
        <li>
          <Link to="/">Trang chủ</Link>
        </li>
        <li>
          <Link to="/products">Sản phẩm</Link>
        </li>
        {/* THÊM LINK THÊM SẢN PHẨM */}
        <li>
          <Link to="/them-san-pham">Thêm SP</Link>
        </li>
        <li>
          <Link to="/about">Giới thiệu</Link>
        </li>
        <li>
          <Link to="/contact">Liên hệ</Link>
        </li>
        {/* THÊM LINK DASHBOARD NẾU ĐÃ ĐĂNG NHẬP */}
        {user && (
          <li>
            <Link to="/dashboard">Quản lý</Link>
          </li>
        )}
      </ul>

      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Tìm kiếm xe..."
          className={styles.searchInput}
        />
        <button className={styles.searchBtn}>🔍</button>
      </div>

      {/* HIỂN THỊ THÔNG TIN USER HOẶC NÚT ĐĂNG NHẬP */}
      <div className={styles.authSection}>
        {user ? (
          <div className={styles.userInfo}>
            <span className={styles.welcomeText}>👋 Chào, {user.fullname}</span>
            <button onClick={handleLogout} className={styles.logoutBtn}>
              🚪 Đăng xuất
            </button>
          </div>
        ) : (
          <Link to="/login" className={styles.loginBtn}>
            🔐 Đăng nhập
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
