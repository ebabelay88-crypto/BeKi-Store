import React from "react";
import promoCard from "./PromoCard";
import "./PromoGrid.css";

const PromoGrid = () => {
  return (
    <section className="promo-container">
      <div className="promo-grid">
        {promoCard.map((item) => (
          <div
            key={item.id}
            className={`promo-card ${item.big ? "big" : ""}`}
          >
            <img src={item.img} alt={item.subtitle} />

            <div className="promo-text">
              {item.title && <h3>{item.title}</h3>}
              <p>{item.subtitle}</p>
              {item.button && <span>{item.button}</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PromoGrid;
