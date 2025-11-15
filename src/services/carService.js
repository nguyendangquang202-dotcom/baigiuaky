import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";

const CARS_COLLECTION = "shopcar";

export const getAllCars = async () => {
  try {
    console.log("🔄 Đang kết nối Firebase...");

    // Kiểm tra kết nối
    if (!db) {
      throw new Error("Không thể kết nối đến Firebase Database");
    }

    const carsCollection = collection(db, CARS_COLLECTION);
    console.log("📁 Collection path:", carsCollection.path);

    const querySnapshot = await getDocs(carsCollection);
    console.log("✅ Số documents:", querySnapshot.size);

    if (querySnapshot.empty) {
      console.log("ℹ️ Collection tồn tại nhưng không có dữ liệu");
      return [];
    }

    const cars = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      console.log("📄 Document data:", data);

      const car = {
        id: doc.id,
        name: data.ten || data.name || "Chưa có tên",
        description: data.mota || data.description || "Chưa có mô tả",
        image:
          data.hinhanh ||
          data.image ||
          "https://via.placeholder.com/300x200?text=No+Image",
        price: data.gia || data.price || 0,
      };
      cars.push(car);
    });

    console.log("🚗 Dữ liệu đã xử lý:", cars);
    return cars;
  } catch (error) {
    console.error("❌ Lỗi chi tiết:", error);
    console.error("Mã lỗi:", error.code);
    console.error("Tin nhắn lỗi:", error.message);

    throw new Error(`Lỗi kết nối database: ${error.message}`);
  }
};
