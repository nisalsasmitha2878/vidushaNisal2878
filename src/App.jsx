import React, { useEffect, useState } from "react";
import Grain from "./components/Grain";
import CursorDot from "./components/CursorDot";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Process from "./components/Process";
import Toolkit from "./components/Toolkit";
import Contact from "./components/Contact";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`pf-root ${loaded ? "pf-loaded" : ""}`}>
      <Grain />
      <CursorDot />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Process />
      <Toolkit />
      <Contact />
    </div>
  );
}
