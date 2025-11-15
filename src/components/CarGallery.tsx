// components/CarGallery.js
import React, { useState, useEffect } from "react";
import { getAllCars } from "../services/carService";
import styles from "../styles/CarGallery.module.css";

const CarGallery = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log("🎯 Bắt đầu lấy dữ liệu từ Firebase...");

        const carsData = await getAllCars();
        console.log("✅ Dữ liệu nhận được:", carsData);

        setCars(carsData);
        setFilteredCars(carsData);
      } catch (err) {
        console.error("💥 Lỗi trong component:", err);
        setError(err.message || "Có lỗi xảy ra khi tải dữ liệu");
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const viewProductDetails = (car) => {
    setSelectedCar(car);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCar(null);
  };

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredCars(cars);
      return;
    }

    const filtered = cars.filter((car) =>
      car.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    console.log("🔍 Tìm kiếm:", searchTerm);
    console.log("📊 Kết quả:", filtered.length, "xe");

    setFilteredCars(filtered);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const clearSearch = () => {
    setSearchTerm("");
    setFilteredCars(cars);
  };

  const addToCart = (car) => {
    setCart((prevCart) => [...prevCart, car]);
    alert(`✅ Đã thêm "${car.name}" vào giỏ hàng!`);
  };

  const addToCartFromModal = () => {
    if (selectedCar) {
      addToCart(selectedCar);
      closeModal();
    }
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const totalPrice = cart.reduce((total, item) => total + (item.price || 0), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("🛒 Giỏ hàng của bạn đang trống!");
      return;
    }

    const confirmCheckout = window.confirm(
      `Bạn có chắc muốn thanh toán?\nTổng tiền: ${totalPrice.toLocaleString(
        "vi-VN"
      )}₫`
    );

    if (confirmCheckout) {
      alert(
        `🎉 Thanh toán thành công!\nTổng tiền: ${totalPrice.toLocaleString(
          "vi-VN"
        )}₫`
      );
      setCart([]);
    }
  };

  if (loading) {
    return (
      <div className={styles.galleryContainer}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>🔄 Đang tải dữ liệu từ database...</p>
          <p className={styles.loadingSubtitle}>Vui lòng chờ trong giây lát</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.galleryContainer}>
        <div className={styles.errorContainer}>
          <h3>❌ Không thể kết nối đến database</h3>
          <p className={styles.errorMessage}>{error}</p>
          <div className={styles.troubleshooting}>
            <h4>🔧 Khắc phục sự cố:</h4>
            <ul>
              <li>✅ Kiểm tra kết nối internet</li>
              <li>✅ Kiểm tra Firebase Rules cho phép đọc</li>
              <li>✅ Đảm bảo collection "shopcar" tồn tại</li>
              <li>✅ Kiểm tra console để biết chi tiết lỗi</li>
            </ul>
          </div>
          <button
            onClick={() => window.location.reload()}
            className={styles.retryButton}
          >
            🔄 Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.galleryContainer}>
      {/* Modal chi tiết sản phẩm - ĐÃ ĐƯỢC CHỈNH SỬA NHỎ GỌN */}
      {showModal && selectedCar && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeButton} onClick={closeModal}>
              ✕
            </button>

            <div className={styles.modalBody}>
              <div className={styles.modalImageContainer}>
                <img
                  src={selectedCar.image}
                  alt={selectedCar.name}
                  className={styles.modalImage}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/300x200?text=No+Image";
                  }}
                />
              </div>

              <div className={styles.modalDetails}>
                <h3 className={styles.modalCarName}>{selectedCar.name}</h3>

                <div className={styles.detailSection}>
                  <p className={styles.productDescription}>
                    {selectedCar.description || "Chưa có mô tả chi tiết"}
                  </p>
                </div>

                <div className={styles.priceSection}>
                  <span className={styles.productPrice}>
                    {selectedCar.price?.toLocaleString("vi-VN")}₫
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button
                className={styles.secondaryButton}
                onClick={() => {
                  alert(`Xem thêm hình ảnh ${selectedCar.name}`);
                }}
              >
                🖼️ Ảnh khác
              </button>
              <button
                className={styles.primaryButton}
                onClick={addToCartFromModal}
              >
                🛒 Thêm giỏ hàng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.title}>🚗 AUTOWORLD</h1>
        <nav className={styles.nav}>
          <span className={styles.navItem}>Trang chủ</span>
          <span className={styles.navItem}>Sản phẩm</span>
          <span className={styles.navItem}>Giới thiệu</span>
          <span className={styles.navItem}>Liên hệ</span>
        </nav>
      </header>

      {/* Search Section */}
      <div className={styles.searchSection}>
        <div className={styles.searchContainer}>
          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="🔍 Tìm kiếm xe theo tên..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              className={styles.searchInput}
            />
            {searchTerm && (
              <button onClick={clearSearch} className={styles.clearButton}>
                ✕
              </button>
            )}
          </div>
          <button onClick={handleSearch} className={styles.searchButton}>
            Tìm kiếm
          </button>
        </div>

        {searchTerm && (
          <div className={styles.searchInfo}>
            <p>
              Tìm thấy <strong>{filteredCars.length}</strong> xe phù hợp với "
              <em>{searchTerm}</em>"
            </p>
          </div>
        )}
      </div>

      <hr className={styles.divider} />

      {/* Products Section */}
      <section className={styles.productsSection}>
        <h2 className={styles.sectionTitle}>
          Danh sách xe ({filteredCars.length} sản phẩm)
        </h2>

        {filteredCars.length === 0 ? (
          <div className={styles.noResults}>
            <p>📭 Không tìm thấy xe nào phù hợp</p>
            {searchTerm && (
              <p>
                Với từ khóa: "<strong>{searchTerm}</strong>"
              </p>
            )}
            <button onClick={clearSearch} className={styles.showAllButton}>
              Hiển thị tất cả xe
            </button>
          </div>
        ) : (
          <div className={styles.carGrid}>
            {filteredCars.map((car) => (
              <div key={car.id} className={styles.carCard}>
                <div
                  className={styles.imageContainer}
                  onClick={() => viewProductDetails(car)}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    className={styles.carImage}
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/300x200?text=No+Image";
                    }}
                  />
                  <div className={styles.viewDetailsOverlay}>
                    👁️ Xem chi tiết
                  </div>
                </div>
                <div className={styles.carInfo}>
                  <h3
                    className={styles.carName}
                    onClick={() => viewProductDetails(car)}
                    style={{ cursor: "pointer", color: "#007bff" }}
                  >
                    {car.name}
                  </h3>
                  <p className={styles.carDescription}>
                    {car.description?.length > 100
                      ? `${car.description.substring(0, 100)}...`
                      : car.description}
                  </p>
                  <p className={styles.carPrice}>
                    💰 {car.price?.toLocaleString("vi-VN")}₫
                  </p>
                  <div className={styles.cardButtons}>
                    <button
                      onClick={() => viewProductDetails(car)}
                      className={styles.viewDetailsButton}
                    >
                      🔍 Xem chi tiết
                    </button>
                    <button
                      onClick={() => addToCart(car)}
                      className={styles.addToCartButton}
                    >
                      🛒 Thêm giỏ hàng
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Cart Section */}
      <section className={styles.cartSection}>
        <h2 className={styles.sectionTitle}>
          🛒 Giỏ hàng của bạn ({cart.length} sản phẩm)
        </h2>

        {cart.length === 0 ? (
          <div className={styles.emptyCart}>
            <p>📦 Chưa có sản phẩm nào trong giỏ hàng</p>
            <p>Hãy thêm xe từ danh sách bên trên!</p>
          </div>
        ) : (
          <>
            <div className={styles.cartItems}>
              {cart.map((item, index) => (
                <div key={index} className={styles.cartItem}>
                  <div className={styles.cartItemInfo}>
                    <span className={styles.cartItemName}>{item.name}</span>
                    <span className={styles.cartItemPrice}>
                      {item.price?.toLocaleString("vi-VN")}₫
                    </span>
                  </div>
                  <button
                    onClick={() => removeFromCart(index)}
                    className={styles.removeButton}
                  >
                    🗑️ Xóa
                  </button>
                </div>
              ))}
            </div>

            <div className={styles.cartSummary}>
              <div className={styles.totalPrice}>
                💰 Tổng cộng:{" "}
                <span className={styles.totalAmount}>
                  {totalPrice.toLocaleString("vi-VN")}₫
                </span>
              </div>
              <button
                onClick={handleCheckout}
                className={styles.checkoutButton}
              >
                💳 Thanh toán
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default CarGallery;
