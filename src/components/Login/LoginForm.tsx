// src/components/Login/LoginForm.tsx
import React, { useState } from "react";
import styles from "../../styles/Login.module.css";

interface LoginFormProps {
  onLogin: (username: string, password: string) => Promise<void>;
  loading: boolean;
  dbStatus?: "checking" | "connected" | "error";
}

const LoginForm: React.FC<LoginFormProps> = ({
  onLogin,
  loading,
  dbStatus,
}) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      await onLogin(username, password);
    } catch (err: any) {
      setError(err.message || "Đăng nhập thất bại!");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <h2 className={styles.title}>ĐĂNG NHẬP HỆ THỐNG</h2>

        {dbStatus === "checking" && (
          <div className={styles.dbStatusChecking}>
            🔄 Đang kết nối database...
          </div>
        )}

        {dbStatus === "error" && (
          <div className={styles.dbStatusError}>
            ❌ Lỗi kết nối database. Kiểm tra console!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="username" className={styles.label}>
              Tên đăng nhập:
            </label>
            <input
              type="text"
              id="username"
              className={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nhập tên đăng nhập"
              disabled={loading}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password" className={styles.label}>
              Mật khẩu:
            </label>
            <input
              type="password"
              id="password"
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
              disabled={loading}
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? "ĐANG ĐĂNG NHẬP..." : "ĐĂNG NHẬP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
