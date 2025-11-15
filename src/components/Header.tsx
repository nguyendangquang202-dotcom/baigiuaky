import React from "react";
import styles from "../styles/Header.module.css"; // theo cấu trúc bạn đang dùng

const Header: React.FC = () => {
  return (
    <header className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1 className={styles.title}>
          Chào mừng đến với{" "}
          <span className={styles.highlight}>Website Ô Tô</span>
        </h1>
        <p className={styles.subtitle}>
          Khám phá các dòng xe mới nhất và ưu đãi hấp dẫn
        </p>
        <button className={styles.cta}>Khám phá ngay</button>
      </div>
    </header>
  );
};

export default Header;
