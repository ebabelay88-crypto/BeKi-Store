import React from "react";
import "./products.css";

const FilterTabs = ({ active, setActive }) => {
  const tabs = [
    { label: "Latest", value: "latest" },
    { label: "Best Seller", value: "best" },
    { label: "Featured", value: "featured" },
  ];

  return (
    <div className="filter-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={active === tab.value ? "active" : ""}
          onClick={() => setActive(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
