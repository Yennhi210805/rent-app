import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const items = [
    {
      id: 1,
      name: "Linen Summer Dress",
      price: "100.000đ",
      img: "https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?w=600",
    },
    {
      id: 2,
      name: "Silk Evening Skirt",
      price: "120.000đ",
      img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600",
    },
    {
      id: 3,
      name: "Modern White Blazer",
      price: "150.000đ",
      img: "https://images.unsplash.com/photo-1539109132381-31a15b2974ea?w=600",
    },
  ];

  return (
    <div>
      <nav className="navbar">
        <div className="logo">
          <h2>RentWear</h2>
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/product">Sản phẩm</Link>
          <Link to="/cart">Giỏ hàng</Link>
          <Link to="/login">Đăng nhập</Link>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>Elegance for Rent</h1>
          <p>Thuê đồ hiệu - Tự tin tỏa sáng mỗi ngày.</p>
          <button className="btn-main">Bộ sưu tập mới</button>
        </div>
      </header>

      <section className="products">
        <div className="section-title">
          <h2>Trending Now</h2>
        </div>
        <div className="grid">
          {items.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.img} alt={product.name} />
              <div className="card-info">
                <h3>{product.name}</h3>
                <p className="price">{product.price} / ngày</p>
                <button
                  className="btn-main"
                  style={{ padding: "0.5rem 1.5rem", fontSize: "0.8rem" }}
                >
                  Thuê ngay
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer
        style={{
          textAlign: "center",
          padding: "3rem",
          background: "#fff",
          color: "#999",
        }}
      >
        <p>© 2026 RentWear - CDIO Project - Duy Tan University</p>
      </footer>
    </div>
  );
}
