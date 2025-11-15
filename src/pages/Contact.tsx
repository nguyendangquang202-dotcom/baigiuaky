import React, { useState } from "react";
import styles from "../styles/Contact.module.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className={styles.contactContainer}>
      <div className={styles.contactContent}>
        {/* Header */}
        <div className={styles.contactHeader}>
          <h1>Liên Hệ Với AUTOWORLD</h1>
          <p>
            Hãy gửi thông tin của bạn, chúng tôi sẽ phản hồi trong thời gian sớm
            nhất!
          </p>
        </div>

        <div className={styles.contactWrapper}>
          {/* Contact Info */}
          <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📍</div>
              <div className={styles.infoContent}>
                <h3>Địa chỉ</h3>
                <p>
                  123 Đường ABC, Quận 1<br />
                  TP. Hồ Chí Minh
                </p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📞</div>
              <div className={styles.infoContent}>
                <h3>Điện thoại</h3>
                <p>
                  +84 123 456 789
                  <br />
                  +84 987 654 321
                </p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>✉️</div>
              <div className={styles.infoContent}>
                <h3>Email</h3>
                <p>
                  contact@autoworld.com
                  <br />
                  support@autoworld.com
                </p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>🕒</div>
              <div className={styles.infoContent}>
                <h3>Giờ làm việc</h3>
                <p>
                  Thứ 2 - Thứ 6: 8:00 - 17:00
                  <br />
                  Thứ 7: 8:00 - 12:00
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <input
                type="text"
                name="name"
                placeholder="Họ và tên *"
                value={formData.name}
                onChange={handleChange}
                required
                className={styles.formInput}
              />
            </div>

            <div className={styles.formGroup}>
              <input
                type="email"
                name="email"
                placeholder="Email của bạn *"
                value={formData.email}
                onChange={handleChange}
                required
                className={styles.formInput}
              />
            </div>

            <div className={styles.formGroup}>
              <textarea
                name="message"
                placeholder="Nội dung liên hệ... *"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                className={styles.formTextarea}
              ></textarea>
            </div>

            <button type="submit" className={styles.submitButton}>
              <span>Gửi liên hệ</span>
              <span className={styles.buttonIcon}>📩</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
