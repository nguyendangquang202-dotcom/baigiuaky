import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import ThemSanPham from "./pages/ThemSanPham";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Chat from "./components/Chat";
import { db } from "./firebase/config2";
import { collection, getDocs } from "firebase/firestore";

// Component Login với kết nối Firebase
const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [dbStatus, setDbStatus] = useState<"checking" | "connected" | "error">(
    "checking"
  );
  const navigate = useNavigate();

  // Kiểm tra kết nối Firebase khi component load
  useEffect(() => {
    const checkFirebaseConnection = async () => {
      try {
        console.log("🔗 Đang kiểm tra kết nối Firebase...");
        const querySnapshot = await getDocs(collection(db, "user")); // SỬA: "users" -> "user"
        console.log("✅ Kết nối Firebase thành công!");
        console.log("📊 Số users:", querySnapshot.size);
        setDbStatus("connected");

        // Hiển thị tất cả users trong console để debug
        querySnapshot.forEach((doc) => {
          console.log(`👤 ${doc.id}:`, doc.data());
        });
      } catch (error) {
        console.error("❌ Lỗi kết nối Firebase:", error);
        setDbStatus("error");
      }
    };

    checkFirebaseConnection();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      console.log("🔐 Đang đăng nhập với:", username);

      // Truy vấn user từ Firebase - SỬA: "users" -> "user"
      const usersRef = collection(db, "user"); // SỬA Ở ĐÂY
      const querySnapshot = await getDocs(usersRef);

      console.log("📋 Tất cả users trong database:");
      let userFound = false;

      querySnapshot.forEach((doc) => {
        const userData = doc.data();
        console.log(`- ${userData.username}: ${userData.password}`);
        if (userData.username === username) {
          userFound = true;
          if (userData.password === password) {
            // Đăng nhập thành công
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem(
              "user",
              JSON.stringify({
                id: doc.id,
                username: userData.username,
                email: userData.email,
                role: userData.role,
                fullname: userData.fullname,
              })
            );

            console.log("✅ Đăng nhập thành công!");
            alert(`🎉 Chào mừng ${userData.fullname}!`);
            navigate("/");
          } else {
            setError("❌ Mật khẩu không chính xác!");
          }
        }
      });

      if (!userFound) {
        setError("❌ Tên đăng nhập không tồn tại!");
      }
    } catch (error) {
      console.error("💥 Lỗi đăng nhập:", error);
      setError("❌ Có lỗi xảy ra khi đăng nhập!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "10px",
          width: "400px",
          textAlign: "center",
          boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: "10px", color: "#333" }}>🔐 ĐĂNG NHẬP</h2>
        <p style={{ marginBottom: "30px", color: "#666" }}>
          Chào mừng đến với AutoWorld
        </p>

        {/* HIỂN THỊ TRẠNG THÁI KẾT NỐI */}
        {dbStatus === "checking" && (
          <div
            style={{
              background: "#fff3cd",
              color: "#856404",
              padding: "10px",
              borderRadius: "4px",
              marginBottom: "15px",
            }}
          >
            🔄 Đang kết nối database...
          </div>
        )}

        {dbStatus === "error" && (
          <div
            style={{
              background: "#f8d7da",
              color: "#721c24",
              padding: "10px",
              borderRadius: "4px",
              marginBottom: "15px",
            }}
          >
            ❌ Lỗi kết nối database! Kiểm tra console.
          </div>
        )}

        {dbStatus === "connected" && (
          <div
            style={{
              background: "#d1edff",
              color: "#004085",
              padding: "10px",
              borderRadius: "4px",
              marginBottom: "15px",
            }}
          >
            ✅ Đã kết nối database thành công!
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label
              style={{ display: "block", marginBottom: "5px", color: "#333" }}
            >
              Tên đăng nhập:
            </label>
            <input
              type="text"
              placeholder="Nhập username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                border: error ? "2px solid #dc3545" : "2px solid #e1e5e9",
                borderRadius: "6px",
                fontSize: "16px",
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px", textAlign: "left" }}>
            <label
              style={{ display: "block", marginBottom: "5px", color: "#333" }}
            >
              Mật khẩu:
            </label>
            <input
              type="password"
              placeholder="Nhập password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                border: error ? "2px solid #dc3545" : "2px solid #e1e5e9",
                borderRadius: "6px",
                fontSize: "16px",
                outline: "none",
              }}
            />
          </div>

          {error && (
            <div
              style={{
                background: "#f8d7da",
                color: "#721c24",
                padding: "10px",
                borderRadius: "4px",
                marginBottom: "15px",
                border: "1px solid #f5c6cb",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || dbStatus !== "connected"}
            style={{
              width: "100%",
              padding: "12px",
              background:
                loading || dbStatus !== "connected"
                  ? "#6c757d"
                  : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              cursor:
                loading || dbStatus !== "connected" ? "not-allowed" : "pointer",
              fontWeight: "600",
            }}
          >
            {loading ? "🔄 ĐANG ĐĂNG NHẬP..." : "ĐĂNG NHẬP"}
          </button>
        </form>
      </div>
    </div>
  );
};

// Component Dashboard
const Dashboard = () => {
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>🎛️ BẢNG ĐIỀU KHIỂN</h1>
      {user && (
        <div
          style={{
            background: "#f8f9fa",
            padding: "20px",
            borderRadius: "8px",
            margin: "20px auto",
            maxWidth: "400px",
          }}
        >
          <h3>👤 Thông tin tài khoản</h3>
          <p>
            <strong>Họ tên:</strong> {user.fullname}
          </p>
          <p>
            <strong>Username:</strong> {user.username}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Vai trò:</strong> {user.role}
          </p>
        </div>
      )}
      <button
        onClick={handleLogout}
        style={{
          padding: "10px 20px",
          background: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        🚪 Đăng xuất
      </button>
    </div>
  );
};

// Component bảo vệ route
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (!isLoggedIn) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>🔒 Truy cập bị từ chối</h2>
        <p>Bạn cần đăng nhập để truy cập trang này!</p>
        <button
          onClick={() => (window.location.href = "/login")}
          style={{ padding: "10px 20px" }}
        >
          Đến trang đăng nhập
        </button>
      </div>
    );
  }

  return <>{children}</>;
};

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Route login - không có Navbar */}
        <Route path="/login" element={<LoginPage />} />

        {/* Route dashboard - cần đăng nhập */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Route thêm sản phẩm */}
        <Route
          path="/them-san-pham"
          element={
            <>
              <Navbar />
              <ThemSanPham />
              <Chat />
            </>
          }
        />

        {/* Các route khác - có Navbar */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <Chat />
            </>
          }
        />
        <Route
          path="/products"
          element={
            <>
              <Navbar />
              <Products />
              <Chat />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Navbar />
              <About />
              <Chat />
            </>
          }
        />
        <Route
          path="/contact"
          element={
            <>
              <Navbar />
              <Contact />
              <Chat />
            </>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
