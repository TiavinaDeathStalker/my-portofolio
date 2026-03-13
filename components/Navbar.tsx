"use client";
import { useState, useEffect } from "react";
import { Menu, X, Code2 } from "lucide-react";

const LINKS = [
  { href: "#about",      label: "À propos"    },
  { href: "#skills",     label: "Compétences" },
  { href: "#experience", label: "Expériences" },
  { href: "#projects",   label: "Projets"     },
  { href: "#contact",    label: "Contact"     },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "all 0.3s",
      padding: scrolled ? "12px 0" : "20px 0",
      background: scrolled ? "rgba(7,5,15,0.9)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(30,24,48,0.8)" : "1px solid transparent",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="#" style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.05rem", letterSpacing: "-0.02em", color: "var(--text)", textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <Code2 size={18} style={{ color: "var(--accent)" }} />
          <span><span style={{ color: "var(--accent)" }}>T.</span>Ratovonanahary</span>
        </a>

        <nav style={{ display: "flex", alignItems: "center", gap: 32 }} className="desktop-nav">
          {LINKS.map(l => <a key={l.href} href={l.href} className="nav-link">{l.label}</a>)}
        </nav>

        <a href="mailto:tiavinaratovonanahary@gmail.com" className="btn-primary desktop-nav" style={{ fontSize: "0.8rem", padding: "9px 20px" }}>
          Me contacter
        </a>

        <button onClick={() => setOpen(v => !v)} className="burger-btn" aria-label="Menu"
          style={{ background: "none", border: "none", color: "var(--text)", cursor: "pointer", padding: 6 }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 2 }}>
          {LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ padding: "12px 8px", color: "var(--text)", textDecoration: "none", fontSize: "1rem", fontWeight: 500, borderBottom: "1px solid var(--border)", display: "block" }}>
              {l.label}
            </a>
          ))}
          <a href="mailto:tiavinaratovonanahary@gmail.com" className="btn-primary" style={{ marginTop: 14, justifyContent: "center" }}>
            Me contacter
          </a>
        </div>
      )}

      <style>{`
        .desktop-nav { display: flex !important; }
        .burger-btn  { display: none !important; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .burger-btn  { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
