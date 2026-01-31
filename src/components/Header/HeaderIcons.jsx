import React from "react";
// Import icons from react-icons
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";

const HeaderIcons = () => {
  return (
    <div className="header-icons">
      {/* Search Input */}
      <div className="header-search">
        <input type="text" placeholder="Search products..." />
        <button>
          <FaSearch />
        </button>
      </div>

      {/* User Icon */}
      <span className="icon">
        <FaUser />
      </span>

      {/* Cart Icon */}
      <span className="icon">
        <FaShoppingCart />
      </span>
    </div>
  );
};

export default HeaderIcons;
