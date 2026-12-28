import React from "react";
import { Sparkles } from "lucide-react";

const Loading = ({ text = "Loading fashion trends..." }) => {
  return (
    <div className="loading-spinner-container">
      <div className="spinner-sparkle-box">
        <Sparkles size={32} className="spin-icon" color="#ff3f6c" />
      </div>
      <p className="loading-text">{text}</p>
    </div>
  );
};

export default Loading;
