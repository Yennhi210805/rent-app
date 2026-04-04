import React from "react";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2 style={{ fontFamily: "Playfair Display" }}>Chào mừng trở lại</h2>
        <input type="email" placeholder="Email của bạn" />
        <input type="password" placeholder="Mật khẩu" />
        <button className="btn-main">Đăng nhập</button>
        <p style={{ marginTop: "1.5rem", fontSize: "0.8rem" }}>
          Chưa có tài khoản?{" "}
          <Link to="/register" style={{ color: "#c2b280" }}>
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  );
}
