import React from "react";
import { Mail, Facebook, Linkedin, Instagram, Github } from "lucide-react";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { site } from "../data";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Reveal as="h2">
          Have a product that needs <em>better design?</em>
        </Reveal>
        <Reveal delay={120}>
          <Magnetic href={`mailto:${site.email}`} as="a" className="contact-email">
            <Mail size={18} /> {site.email}
          </Magnetic>
        </Reveal>
        <Reveal delay={200} className="socials">
          <a href="https://web.facebook.com/Vidushanisalsasmitha" className="social-btn" aria-label="Facebook"><Facebook size={18} /></a>
          <a href="https://www.linkedin.com/in/vidusha-nisal-b6286836a/" className="social-btn" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href="https://www.instagram.com/vidusha_nisal2878/" className="social-btn" aria-label="Instagram"><Instagram size={18} /></a>
          <a href="https://github.com/nisalsasmitha2878" className="social-btn" aria-label="Github"><Github size={18} /></a>
        </Reveal>
        <div className="foot-note mono">
          <span>© 2026 {site.name.toUpperCase()} — {site.role.toUpperCase()}</span>
          <span>{site.location.toUpperCase()}</span>
        </div>
      </div>
    </section>
  );
}
