import React from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "../data";

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Reveal className="sec-eyebrow mono">SELECTED WORK</Reveal>
            <Reveal delay={80} as="h2" className="sec-title">Recent projects</Reveal>
          </div>
          <Reveal delay={140} className="sec-note">
            A few products I've taken from early research through shipped UI.
          </Reveal>
        </div>

        <div className="work-list">
          {projects.map((p, i) => (
            <Reveal key={p.n} delay={i * 90}>
              <a href="#" className="proj-card" aria-label={`${p.name} case study`}>
                <span className="proj-n mono">{p.n}</span>
                <div>
                  <h3 className="proj-name">{p.name}</h3>
                  <p className="proj-role mono">{p.role} — {p.year}</p>
                  <div className="proj-tags">
                    {p.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </div>
                <span className="proj-arrow"><ArrowUpRight size={20} /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
