import React from "react";
import { Sparkles, ShieldCheck, Award, Heart, Users, Truck } from "lucide-react";

const About = () => {
  return (
    <div className="about-page-container">
      <div className="about-hero-section">
        <div className="sparkle-badge">
          <Sparkles size={16} color="#ff3f6c" /> ABOUT SCATCH STUDIO
        </div>
        <h1>Redefining Modern Fashion Shopping</h1>
        <p className="hero-desc">
          SCATCH Studio is India's premier fashion & lifestyle platform, bringing you 100% original global brands, ethnic couture, and streetwear.
        </p>
      </div>

      <div className="about-stats-grid">
        <div className="stat-box">
          <h2>100K+</h2>
          <p>Curated Fashion Styles</p>
        </div>
        <div className="stat-box">
          <h2>500+</h2>
          <p>Top Global & Local Brands</p>
        </div>
        <div className="stat-box">
          <h2>1M+</h2>
          <p>Happy Fashion Enthusiasts</p>
        </div>
        <div className="stat-box">
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>
      </div>

      <div className="about-values-section">
        <h3>OUR CORE COMMITMENTS</h3>
        <div className="values-grid">
          <div className="value-card">
            <ShieldCheck size={32} color="#ff3f6c" />
            <h4>100% Original Authenticity</h4>
            <p>Every product is directly sourced from authorized brand distributors with zero compromise on quality.</p>
          </div>

          <div className="value-card">
            <Truck size={32} color="#ff3f6c" />
            <h4>Express Nationwide Shipping</h4>
            <p>Enjoy fast 24-48 hour delivery with real-time package tracking right to your doorstep.</p>
          </div>

          <div className="value-card">
            <Award size={32} color="#ff3f6c" />
            <h4>Seamless 14-Day Returns</h4>
            <p>No questions asked easy exchange policy for total hassle-free shopping confidence.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;