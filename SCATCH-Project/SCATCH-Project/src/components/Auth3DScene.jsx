import React, { useState, useCallback } from "react";
import { Sparkles, ShoppingBag, ShieldCheck, Truck, Tag } from "lucide-react";

export const useTilt3D = (maxTilt = 8) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - y) * maxTilt * 2;
      setTilt({
        rotateX,
        rotateY,
        glareX: Math.round(x * 100),
        glareY: Math.round(y * 100),
      });
    },
    [maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  }, []);

  const cardStyle = {
    transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
    "--glare-x": `${tilt.glareX}%`,
    "--glare-y": `${tilt.glareY}%`,
  };

  return { cardStyle, handleMouseMove, handleMouseLeave };
};

export const Auth3DBackground = () => (
  <div className="scatch-3d-bg" aria-hidden="true">
    <div className="scatch-3d-grid" />
    <div className="scatch-orb orb-pink" />
    <div className="scatch-orb orb-slate" />
    <div className="scatch-orb orb-soft" />
    <div className="scatch-cube cube-one">
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
    <div className="scatch-cube cube-two">
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
    <div className="scatch-float-ring ring-one" />
    <div className="scatch-float-ring ring-two" />
  </div>
);

export const AuthBrandVisual = () => (
  <div className="auth-visual-panel">
    <div className="auth-visual-badge">
      <Sparkles size={15} />
      <span>SCATCH FASHION STUDIO</span>
    </div>

    <h1 className="auth-visual-title">
      Elevate Your <span>Everyday Style</span>
    </h1>
    <p className="auth-visual-sub">
      Curated streetwear, ethnic couture, sneakers & essentials — built for
      effortless shopping.
    </p>

    <div className="visual-3d-stage">
      <div className="floating-fashion-card card-main">
        <div className="ffc-top">
          <span className="ffc-pill">NEW DROP</span>
          <ShoppingBag size={18} />
        </div>
        <div className="ffc-brand">SCATCH</div>
        <div className="ffc-caption">Season Edit • 2026</div>
        <div className="ffc-coupon">
          <Tag size={14} />
          <span>
            Code <strong>SCATCH500</strong> — ₹500 OFF
          </span>
        </div>
      </div>

      <div className="floating-fashion-card card-mini card-mini-top">
        <ShieldCheck size={18} />
        <div>
          <strong>100% Original</strong>
          <span>Verified Brands</span>
        </div>
      </div>

      <div className="floating-fashion-card card-mini card-mini-bottom">
        <Truck size={18} />
        <div>
          <strong>Express Delivery</strong>
          <span>Free above ₹999</span>
        </div>
      </div>
    </div>
  </div>
);

