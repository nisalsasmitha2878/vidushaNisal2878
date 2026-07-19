import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "../data";
import profileImg from "../assets/profile.jpg";

export default function Nav() {
  const [showDetails, setShowDetails] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  return (
    <nav className="pf-nav">
      <div className="wrap pf-nav-inner">
        <div className="pf-profile-block">
          <button
            type="button"
            className="pf-profile-trigger"
            onMouseEnter={() => setShowDetails(true)}
            onMouseLeave={() => setShowDetails(false)}
            onFocus={() => setShowDetails(true)}
            onBlur={() => setShowDetails(false)}
            aria-expanded={showDetails}
          >
            <img src={profileImg} alt="Profile" className="pf-my-1" />
          </button>

          {showDetails && (
            <div className="pf-profile-details">
              <img src={profileImg} alt="Vidusha Nisal" className="pf-profile-photo" />
              <p className="pf-profile-name">{site.name}</p>
              <p className="pf-profile-role">{site.role}</p>
              <p className="pf-profile-meta">{site.location}</p>
              <a href={`mailto:${site.email}`} className="pf-profile-email">
                {site.email}
              </a>
            </div>
          )}
        </div>

        <div className="pf-logo mono">
          {site.logoShort}
          <span className="dot">.</span>
          {site.logoRest}
        </div>
        <div className="pf-links">
          <a href="#process">Process</a>
          <a href="#about">About</a>
          <a href="#contact" className="pf-cta">Get in touch</a>
        </div>
        <button
          type="button"
          className="pf-mobile-menu-btn"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          aria-label="Toggle menu"
        >
          {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
        {showMobileMenu && (
          <div className="pf-mobile-menu">
            <a href="#process" onClick={() => setShowMobileMenu(false)}>Process</a>
            <a href="#about" onClick={() => setShowMobileMenu(false)}>About</a>
            <a href="#contact" className="pf-cta" onClick={() => setShowMobileMenu(false)}>Get in touch</a>
          </div>
        )}
      </div>
    </nav>
  );
}
