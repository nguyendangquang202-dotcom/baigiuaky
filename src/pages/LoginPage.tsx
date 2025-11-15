// src/pages/LoginPage.tsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../components/Login/LoginForm";
import { authService } from "../services/authService";
import { testFirebaseConnection } from "../services/testFirebase";

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [dbStatus, setDbStatus] = useState<"checking" | "connected" | "error">(
    "checking"
  );
  const navigate = useNavigate();

  // Test kết nối khi trang load
  useEffect(() => {
    const checkConnection = async () => {
      const isConnected = await testFirebaseConnection();
      setDbStatus(isConnected ? "connected" : "error");
    };

    checkConnection();
  }, []);

  const handleLogin = async (username: string, password: string) => {
    setLoading(true);
    try {
      const result = await authService.login(username, password);
      if (result.success) {
        console.log("🎉 Đăng nhập thành công, chuyển hướng...");
        navigate("/dashboard");
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      console.error("💥 Lỗi:", error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginForm onLogin={handleLogin} loading={loading} dbStatus={dbStatus} />
  );
};

export default LoginPage;
