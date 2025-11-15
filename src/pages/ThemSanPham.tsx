// src/pages/ThemSanPham.tsx
import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config2";

const ThemSanPham = () => {
  const [product, setProduct] = useState({
    ten: "",
    gia: "",
    hinhanh: "",
    mota: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // THÊM VÀO COLLECTION "shopcar"
      const docRef = await addDoc(collection(db, "shopcar"), {
        ten: product.ten,
        gia: Number(product.gia),
        hinhanh: product.hinhanh,
        mota: product.mota,
        createdAt: new Date(),
      });

      setMessage("✅ Thêm sản phẩm thành công vào shopcar!");
      setProduct({ ten: "", gia: "", hinhanh: "", mota: "" });
    } catch (error: any) {
      console.error("Lỗi:", error);
      setMessage("❌ Lỗi khi thêm sản phẩm!");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "50px auto" }}>
      <h2 style={{ textAlign: "center" }}>🚗 Thêm Sản Phẩm Mới</h2>

      <form
        onSubmit={handleSubmit}
        style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px" }}
      >
        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            name="ten"
            value={product.ten}
            onChange={handleChange}
            placeholder="Tên sản phẩm"
            required
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <input
            type="number"
            name="gia"
            value={product.gia}
            onChange={handleChange}
            placeholder="Giá sản phẩm"
            required
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            name="hinhanh"
            value={product.hinhanh}
            onChange={handleChange}
            placeholder="URL hình ảnh"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <textarea
            name="mota"
            value={product.mota}
            onChange={handleChange}
            placeholder="Mô tả sản phẩm"
            required
            rows={3}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: loading ? "#ccc" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Đang thêm..." : "Thêm Sản Phẩm"}
        </button>
      </form>

      {message && (
        <div
          style={{
            marginTop: "15px",
            padding: "10px",
            backgroundColor: message.includes("✅") ? "#d4ffd4" : "#ffd4d4",
            textAlign: "center",
            borderRadius: "4px",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
};

export default ThemSanPham;
