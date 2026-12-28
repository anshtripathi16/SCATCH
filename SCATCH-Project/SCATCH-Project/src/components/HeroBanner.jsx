import React, { useState, useEffect } from "react";
import { HERO_SLIDES } from "../data/products";
import { useShop } from "../context/ShopContext";
import { ChevronLeft, ChevronRight, ArrowRight, Zap } from "lucide-react";

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { setSelectedCategory } = useShop();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="hero-banner-container">
      <div
        className="hero-slide-wrapper"
        style={{ background: slide.bgGradient }}
      >
        <div className="hero-slide-content">
          <div className="hero-text-area">
            <span className="hero-flash-pill">
              <Zap size={16} className="inline-icon" /> LIMITED TIME OFFER
            </span>
            <h1 className="hero-title">{slide.title}</h1>
            <h2 className="hero-subtitle">{slide.subtitle}</h2>
            <p className="hero-tagline">{slide.tagline}</p>
            <button
              className="hero-cta-btn"
              onClick={() => setSelectedCategory(slide.category)}
            >
              {slide.cta} <ArrowRight size={18} />
            </button>
          </div>

          <div className="hero-image-area">
            <img
              src={slide.image}
              alt={slide.title}
              className="hero-img-showcase"
            />
            <div className="hero-img-badge">
              <span>SPECIAL FESTIVAL EDITION</span>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button className="slider-arrow prev-arrow" onClick={handlePrev} aria-label="Previous slide">
          <ChevronLeft size={28} />
        </button>
        <button className="slider-arrow next-arrow" onClick={handleNext} aria-label="Next slide">
          <ChevronRight size={28} />
        </button>

        {/* Slide Indicators */}
        <div className="slider-dots">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              className={`dot ${idx === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
