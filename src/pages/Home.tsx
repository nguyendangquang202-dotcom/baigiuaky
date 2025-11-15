import React from "react";
import Header from "../components/Header";
import styles from "../styles/Home.module.css";

const Home = () => {
  return (
    <div className={styles.homeContainer}>
      <Header />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Khám phá thế giới xe hơi hiện đại</h1>
          <p>Những mẫu xe sang trọng, mạnh mẽ và công nghệ tiên tiến nhất</p>
          <button className={styles.ctaButton}>Khám phá ngay 🚗</button>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className={styles.feature}>
          <div className={styles.featureIcon}>🚘</div>
          <h3>Đa dạng mẫu mã</h3>
          <p>Hàng trăm dòng xe từ sedan đến SUV</p>
        </div>

        <div className={styles.feature}>
          <div className={styles.featureIcon}>💰</div>
          <h3>Giá ưu đãi</h3>
          <p>Chính sách giá tốt, trả góp linh hoạt</p>
        </div>

        <div className={styles.feature}>
          <div className={styles.featureIcon}>🔧</div>
          <h3>Dịch vụ tận tâm</h3>
          <p>Bảo dưỡng và chăm sóc khách hàng chuyên nghiệp</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
