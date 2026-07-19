import React from "react";
import Reveal from "./Reveal";
import { tools } from "../data";

export default function Toolkit() {
  return (
    <section className="toolkit">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Reveal className="sec-eyebrow mono">TOOLKIT</Reveal>
            <Reveal delay={80} as="h2" className="sec-title">Everything, in one file</Reveal>
          </div>
          <Reveal delay={140} className="sec-note">
            Research boards, wireframes, prototypes, and dev handoff — I run
            the whole process in Figma, start to finish.
          </Reveal>
        </div>
        <Reveal delay={140} className="chip-wrap">
          {tools.map((t) => <span key={t} className="chip">{t}</span>)}
        </Reveal>
      </div>
    </section>
  );
}
