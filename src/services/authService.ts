// src/services/authService.ts
import { db } from "../firebase/config2";
import { collection, query, where, getDocs } from "firebase/firestore";

export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  fullname: string;
  phone: string;
  created_at: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: User;
}

class AuthService {
  async login(username: string, password: string): Promise<LoginResponse> {
    try {
      console.log("🔐 Đang đăng nhập với:", username);

      // Truy vấn user từ Firebase
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("username", "==", username));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        console.log("❌ Không tìm thấy user:", username);
        return {
          success: false,
          message: "Tên đăng nhập không tồn tại!",
        };
      }

      // Lấy user đầu tiên tìm thấy
      const userDoc = querySnapshot.docs[0];
      const userData = userDoc.data();

      console.log("📋 User tìm thấy:", userData);

      // Kiểm tra mật khẩu
      if (userData.password !== password) {
        console.log("❌ Sai mật khẩu");
        return {
          success: false,
          message: "Mật khẩu không chính xác!",
        };
      }

      // Tạo user object
      const user: User = {
        id: userDoc.id,
        username: userData.username,
        email: userData.email,
        role: userData.role,
        fullname: userData.fullname,
        phone: userData.phone,
        created_at: userData.created_at,
      };

      // Lưu thông tin đăng nhập
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("isAuthenticated", "true");

      console.log("✅ Đăng nhập thành công:", user.username);

      return {
        success: true,
        message: "Đăng nhập thành công!",
        user: user,
      };
    } catch (error) {
      console.error("💥 Lỗi đăng nhập:", error);
      return {
        success: false,
        message: "Có lỗi xảy ra khi đăng nhập!",
      };
    }
  }

  logout(): void {
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
    console.log("🚪 Đã đăng xuất");
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated(): boolean {
    return localStorage.getItem("isAuthenticated") === "true";
  }
}

export const authService = new AuthService();
