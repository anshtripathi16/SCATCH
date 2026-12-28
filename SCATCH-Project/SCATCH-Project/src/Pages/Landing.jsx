import React from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  LogIn,
  UserPlus,
  ShieldCheck,
  Truck,
  RefreshCw,
  Tag,
} from "lucide-react";
import { Auth3DBackground, useTilt3D } from "../components/Auth3DScene";

const Landing = () => {
  const { cardStyle, handleMouseMove, handleMouseLeave } = useTilt3D(7);

  return (
    <div className="scatch-landing-screen">
      <Auth3DBackground />

      <header className="landing-topbar">
        <Link to="/" className="landing-brand">
          <div className="landing-logo-icon">
            <Sparkles size={20} color="#ffffff" />
          </div>
          <div>
            <span className="landing-brand-name">SCATCH</span>
            <span className="landing-brand-tag">FASHION STUDIO</span>
          </div>
        </Link>

        <nav className="landing-nav-actions">
          <Link to="/login" className="landing-btn landing-btn-ghost">
            <LogIn size={16} />
            <span>Sign In</span>
          </Link>
          <Link to="/register" className="landing-btn landing-btn-primary">
            <UserPlus size={16} />
            <span>Create Account</span>
          </Link>
        </nav>
      </header>

      <main className="landing-hero-grid">
        <section className="landing-copy-col">
          <div className="landing-eyebrow">
            <Sparkles size={14} />
            <span>EXCLUSIVE MEMBER ACCESS</span>
          </div>

          <h1 className="landing-headline">
            Discover Bold Fashion With <span>SCATCH</span>
          </h1>

          <p className="landing-description">
            Sign in to unlock curated drops, flash deals, fast nationwide
            shipping, and member-only rewards on every order.
          </p>

          <div className="landing-cta-group">
            <Link to="/register" className="landing-cta-main">
              <span>Get Started Free</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="landing-cta-secondary">
              <span>I Already Have an Account</span>
            </Link>
          </div>

          <div className="landing-trust-row">
            <div className="trust-item">
              <ShieldCheck size={18} />
              <span>100% Original</span>
            </div>
            <div className="trust-item">
              <Truck size={18} />
              <span>Free Delivery ₹999+</span>
            </div>
            <div className="trust-item">
              <RefreshCw size={18} />
              <span>14-Day Returns</span>
            </div>
          </div>
        </section>

        <section className="landing-stage-col">
          <div
            className="landing-3d-showcase"
            style={cardStyle}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="showcase-glare" />
            <div className="showcase-layer layer-back" />
            <div className="showcase-layer layer-mid" />
            <div className="showcase-card-face">
              <div className="showcase-header">
                <span className="showcase-chip">SIGNATURE EDIT</span>
                <span className="showcase-year">2026</span>
              </div>

              <div className="showcase-emblem">
                <Sparkles size={36} color="#ffffff" />
              </div>

              <h2 className="showcase-title">SCATCH</h2>
              <p className="showcase-sub">Streetwear • Ethnic • Sneakers</p>

              <div className="showcase-offer-strip">
                <Tag size={15} />
                <span>
                  Flat ₹500 OFF with code <strong>SCATCH500</strong>
                </span>
              </div>

              <div className="showcase-stats">
                <div>
                  <strong>100K+</strong>
                  <span>Styles</span>
                </div>
                <div>
                  <strong>500+</strong>
                  <span>Brands</span>
                </div>
                <div>
                  <strong>24/7</strong>
                  <span>Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Landing;

