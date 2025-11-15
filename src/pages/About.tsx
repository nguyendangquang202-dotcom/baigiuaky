import React from "react";
import styles from "../styles/About.module.css";

const About = () => {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.aboutContent}>
        {/* Hero Section */}
        <div className={styles.heroSection}>
          <div className={styles.heroBackground}></div>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Về AUTOWORLD</h1>
            <p className={styles.heroSubtitle}>
              Hành trình đưa những chiếc xe tuyệt vời nhất đến với bạn
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className={styles.mainContent}>
          {/* Mission Section */}
          <div className={styles.missionSection}>
            <div className={styles.missionContent}>
              <h2>Sứ Mệnh Của Chúng Tôi</h2>
              <p className={styles.missionText}>
                AUTOWORLD không chỉ là nơi bán xe - chúng tôi là cầu nối đưa bạn
                đến với những trải nghiệm di chuyển đẳng cấp. Với sứ mệnh mang
                đến những dòng xe{" "}
                <span className={styles.highlight}>
                  cao cấp, hiện đại và sang trọng
                </span>{" "}
                nhất, chúng tôi luôn nỗ lực tạo ra trải nghiệm mua xe{" "}
                <span className={styles.highlight}>
                  dễ dàng, chuyên nghiệp và đáng nhớ
                </span>{" "}
                cho mỗi khách hàng.
              </p>
            </div>
            <div className={styles.missionImage}>
              <div className={styles.imagePlaceholder}>🚗✨</div>
            </div>
          </div>

          {/* Values Section */}
          <div className={styles.valuesSection}>
            <h2 className={styles.valuesTitle}>Giá Trị Cốt Lõi</h2>
            <div className={styles.valuesGrid}>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>🎯</div>
                <h3>Chất Lượng</h3>
                <p>
                  Mỗi chiếc xe đều trải qua quy trình kiểm định nghiêm ngặt, đảm
                  bảo tiêu chuẩn cao nhất
                </p>
              </div>

              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>💝</div>
                <h3>Tin Cậy</h3>
                <p>
                  Uy tín được xây dựng qua từng giao dịch, mang đến sự an tâm
                  tuyệt đối
                </p>
              </div>

              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>⚡</div>
                <h3>Đổi Mới</h3>
                <p>
                  Luôn cập nhật những công nghệ và xu hướng mới nhất trong ngành
                  ô tô
                </p>
              </div>

              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>🤝</div>
                <h3>Đồng Hành</h3>
                <p>
                  Hỗ trợ khách hàng 24/7, từ tư vấn mua xe đến dịch vụ hậu mãi
                </p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className={styles.contactSection}>
            <div className={styles.contactCard}>
              <h2>Kết Nối Với AUTOWORLD</h2>
              <div className={styles.contactInfo}>
                <div className={styles.contactItem}>
                  <span className={styles.contactIcon}>📧</span>
                  <div>
                    <h4>Email</h4>
                    <a
                      href="mailto:nguyendangquang202@gmail.com"
                      className={styles.contactLink}
                    >
                      nguyendangquang202@gmail.com
                    </a>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <span className={styles.contactIcon}>🌍</span>
                  <div>
                    <h4>Trụ Sở Chính</h4>
                    <p>TP Hồ Chí Minh, Việt Nam</p>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <span className={styles.contactIcon}>🕒</span>
                  <div>
                    <h4>Thời Gian Làm Việc</h4>
                    <p>Thứ 2 - Chủ Nhật: 8:00 - 20:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
