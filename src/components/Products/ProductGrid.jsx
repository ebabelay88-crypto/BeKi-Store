import React, { useState } from "react";
import products from "./products";
import ProductCard from "./ProductCard";
import FilterTabs from "./FilterTabs";
import "./products.css";

const ProductGrid = () => {
  const [activeTab, setActiveTab] = useState("latest");

  const filteredProducts = products.filter(
    (product) => product.tag === activeTab
  );

  return (
    <section className="products-section">
      <div className="products-header">
        <h2>Top Products</h2>
        <FilterTabs active={activeTab} setActive={setActiveTab} />
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
