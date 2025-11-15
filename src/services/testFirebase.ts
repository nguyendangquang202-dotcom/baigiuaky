// src/services/testFirebase.ts
import { db } from "../firebase/config2";
import { collection, getDocs } from "firebase/firestore";

export const testFirebaseConnection = async () => {
  try {
    console.log("🔗 Đang kết nối Firebase...");
    const querySnapshot = await getDocs(collection(db, "users"));
    console.log("✅ Kết nối Firebase THÀNH CÔNG!");
    console.log("📊 Số users trong database:", querySnapshot.size);

    if (querySnapshot.size === 0) {
      console.log("⚠️  Chưa có users nào trong database!");
    } else {
      querySnapshot.forEach((doc) => {
        console.log(`👤 User: ${doc.data().username} (${doc.id})`);
      });
    }

    return true;
  } catch (error) {
    console.error("❌ Lỗi kết nối Firebase:", error);
    return false;
  }
};
