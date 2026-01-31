import React, { useState } from "react";
import sliderImages from "./sliderImages";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./HeroSlider.css";

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slide = sliderImages[currentIndex];

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === sliderImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? sliderImages.length - 1 : prev - 1
    );
  };

  return (
    <section className="hero-slider">
      

      {/* Image */}
      <div className="hero-image">
        <img src={slide.img} alt={slide.title} />
      </div>

      {/* Content */}
      <div className="hero-content">
        <span className="discount">{slide.discount}</span>
        <h1 className="hero-title">{slide.title}</h1>
        <p className="hero-offer">{slide.offer}</p>
        <button className="hero-btn">{slide.buttonText}</button>
      </div>

      {/* Arrows */}
      <button className="arrow left" onClick={prevSlide}>
        <FaChevronLeft />
      </button>
      <button className="arrow right" onClick={nextSlide}>
        <FaChevronRight />
      </button>
    </section>
  );
};

export default HeroSlider;
