import React from "react";
import "../styles/logoIntro.css";
import logoImg from '../assets/logoPic.jpg';

export default function LogoIntro({ onEnd }) {
  return (
    <div className="logo-stage">
      <div className="logo-box" onAnimationEnd={onEnd}>
        <img src={logoImg} alt="لوگو" className="logo-img" />
      </div>
    </div>
  );
}