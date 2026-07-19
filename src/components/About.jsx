import React from "react";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <div>
          <Reveal className="sec-eyebrow mono">ABOUT</Reveal>
          <Reveal delay={100} as="p">
            I believe good design is mostly invisible — it just makes the
            right thing feel obvious. My process starts with research, not
            Figma, and I don't call something finished until it's been
            tested with real people.
          </Reveal>
          <Reveal delay={180} as="p">
            Outside client work, I write about interface craft and spend an
            unreasonable amount of time redesigning apps I already like.
          </Reveal>
        </div>
        
      </div>
    </section>
  );
}
