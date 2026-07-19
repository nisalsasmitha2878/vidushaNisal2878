import React from "react";
import Reveal from "./Reveal";
import { process } from "../data";

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Reveal className="sec-eyebrow mono">HOW I WORK</Reveal>
            <Reveal delay={80} as="h2" className="sec-title">A four-step process</Reveal>
          </div>
          <Reveal delay={140} className="sec-note">
            Same shape on every project, adapted to the problem in front of me.
          </Reveal>
        </div>
        <div className="proc-grid">
          {process.map((s, i) => (
            <Reveal key={s.n} delay={i * 90} className="proc-cell">
              <span className="proc-n mono">{s.n}</span>
              <div>
                <h3 className="proc-title">{s.title}</h3>
                <p className="proc-text">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
