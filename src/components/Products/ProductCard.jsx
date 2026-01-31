import React from "react";
import { FaStar } from "react-icons/fa";
import "./products.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h4>{product.name}</h4>

      <div className="rating">
        {[...Array(product.rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      <div className="price">
        ${product.price}
        {product.oldPrice && <span>${product.oldPrice}</span>}
      </div>
    </div>
  );
};

export default ProductCard;
