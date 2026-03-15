import React from "react";
import "./Overlay.css";

export default function Overlay() {
  return (
    <div className="overlay-bg">
      <div className="overlay-bg-effects" />
      <div className="overlay-content">
        <div className="overlay-live">
          <span className="live-dot" />
          EN VIVO
        </div>
        <h1 className="overlay-title">¡Stream de Videojuegos!</h1>
        <div className="overlay-camera-row">
          <div className="camera-frame">
            <span className="camera-label">CAMARA</span>
          </div>
        </div>
        <div className="overlay-neon-cards">
          <div className="neon-card neon-1">
            <div className="neon-dot" />
            <span>
              <b>🐉 Jugador: </b>
              <span className="neon-text">@Simba</span>
            </span>
          </div>
          <div className="neon-card neon-2">
            <div className="neon-dot" />
            <span>
              <b>🔥 Medalla: </b>
              <span className="neon-text">DIVINE</span>
            </span>
          </div>
        </div>
        <div className="tiktok-info">
          <span className="neon-tiktok">
            <svg viewBox="0 0 24 24" width="22" height="22" style={{verticalAlign: "middle", marginRight: "7px"}}>
              <path fill="#fff" d="M12.728 3.032V15.06a3.06 3.06 0 1 1-3.06-3.06c.146 0 .288.013.429.031V9.85c-.141-.011-.283-.024-.429-.024A6.21 6.21 0 1 0 15.94 16.036V5.418a6.44 6.44 0 0 0 3.06.797V3.032a3.06 3.06 0 0 1-3.06-3.06h-3.212Z"/>
            </svg>
            @qennn
          </span>
        </div>
      </div>
    </div>
  );
}