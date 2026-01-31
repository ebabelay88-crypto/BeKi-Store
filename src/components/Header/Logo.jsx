import React from "react";
import logo from "../../assets/logo.png"; // ✅ MISSING IMPORT

const Logo = () => {
  return (
    <div className="logo">
      <div className="logo-container">
        <img src={logo} alt="BeKi Store Logo" />
        <p>BeKi Store</p>
      </div>
    </div>
  );
};

export default Logo;
