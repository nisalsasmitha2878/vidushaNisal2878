import React, { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import RulerTop from "./RulerTop";
import profileImg from "../assets/profile.jpg";
import bgImg from "../assets/bg.jpg";
import { site } from "../data";

export default function Hero() {
  const heroRef = useRef(null);
  const [coord, setCoord] = useState({ x: 0, y: 0, show: false });

  const onHeroMove = (e) => {
    const r = heroRef.current.getBoundingClientRect();
    setCoord({
      x: Math.round(e.clientX - r.left),
      y: Math.round(e.clientY - r.top),
      show: true,
    });
  };

  return (
    <header
      className="hero"
      ref={heroRef}
      onMouseMove={onHeroMove}
      onMouseLeave={() => setCoord((c) => ({ ...c, show: false }))}
      style={{ "--hero-bg-image": `url(${bgImg})` }}
    >
      <div className="hero-bg" style={{ backgroundImage: `linear-gradient(180deg, rgba(10,10,11,0.55) 0%, rgba(10,10,11,0.86) 62%, rgba(10,10,11,1) 100%), linear-gradient(0deg, rgba(226,65,63,0.28), rgba(226,65,63,0.28)), url(${bgImg})` }} />
      <RulerTop />
      <span
        className={`coord mono ${coord.show ? "show" : ""}`}
        style={{ left: coord.x, top: coord.y }}
      >
        x:{coord.x} y:{coord.y}
      </span>

      <div className="wrap hero-inner">
        <div className="hero-grid">
          <div>
            <Reveal className="eyebrow mono">PORTFOLIO — 2026</Reveal>
            <Reveal delay={100} as="h1">
              I design interfaces <em>people actually want to use.</em>
            </Reveal>
            <Reveal delay={200} as="p" className="lead">
              Hi, I'm {site.name} — a product &amp; UI/UX designer who takes
              ideas from messy first sketch to shipped, tested interface.
              Currently designing for early-stage products, end to end.
            </Reveal>
            <Reveal delay={300}>
              <div className="hero-cta">
                <Magnetic href="#contact" className="btn btn-primary">
                  Get in touch <ArrowUpRight size={16} />
                </Magnetic>
                
              </div>
            </Reveal>
          </div>

          <Reveal delay={250} className="portrait-wrap">
            
          </Reveal>
        </div>
      </div>
    </header>
  );
}
