import React from "react";
import "../styles/Header.css";

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">

        {/* Logo */}
        <div className="logo-circle" aria-label="VNRVJIET Logo">V</div>

        {/* College Name */}
        <div className="header-text">
          <h1 className="header-title">VNRVJIET Help Desk</h1>
          <p className="header-subtitle">
            Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering &amp; Technology
          </p>
        </div>

        {/* Badges */}
        <div className="header-badges">
          <span className="badge-naac">NAAC A++</span>
          <span className="badge-ai">
            <span className="status-dot" aria-hidden="true" />
            AI Online
          </span>
        </div>

      </div>
    </header>
  );
}

export default Header;
