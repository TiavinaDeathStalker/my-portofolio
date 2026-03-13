"use client";
import { Database, Globe, Code2, GraduationCap, CheckCircle2 } from "lucide-react";

const EXPERIENCES = [
  {
    Icon: Database,
    role:    "Administrateur de Base de Données",
    company: "ARATO — Fianarantsoa",
    period:  "Mars 2025 → Déc 2025",
    type:    "DBA",
    color:   "#f0abfc",
    active:  true,
    bullets: [
      "Installation et configuration d'Oracle 19c sous Linux",
      "Création et gestion de schémas de données complexes",
      "Sauvegarde et restauration via RMAN",
      "Développement d'applications avec Oracle APEX",
    ],
    tags: ["Oracle 19c", "Linux", "RMAN", "PL/SQL", "Oracle APEX"],
  },
  {
    Icon: Globe,
    role:    "Développeur Web Fullstack",
    company: "VARUNA — Fianarantsoa",
    period:  "Août 2024 → Nov 2024",
    type:    "Fullstack",
    color:   "#a78bfa",
    active:  false,
    bullets: [
      "Conception d'un site de visite virtuelle pour le circuit d'Ambatolahy",
      "Architecture MERN (MongoDB, Express, React, Node)",
      "Optimisation des performances et UX",
    ],
    tags: ["React JS", "Node JS", "Express JS", "MongoDB"],
  },
  {
    Icon: Code2,
    role:    "Développeur Web",
    company: "ARO — Fianarantsoa",
    period:  "Août 2023 → Nov 2023",
    type:    "Backend",
    color:   "#c084fc",
    active:  false,
    bullets: [
      "Application web de gestion des contrats d'assurances",
      "Modélisation de la base de données relationnelle",
      "Développement des fonctionnalités CRUD et rapports",
    ],
    tags: ["PHP", "MySQL"],
  },
];

const EDUCATION = [
  { degree: "Master 2 en Informatique", school: "ENI — École Nationale d'Informatique Madagascar", period: "En cours", current: true },
  { degree: "Licence en Informatique",  school: "ENI — École Nationale d'Informatique Madagascar", period: "2023 – 2024", current: false },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "100px 20px", position: "relative" }}>
      <div className="orb orb-pink" style={{ width: 400, height: 400, top: "20%", right: "-5%" }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
          <span className="section-label">03 — Expériences</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        {/* Timeline */}
        <div style={{ position: "relative", paddingLeft: 36, marginBottom: 64 }}>
          <div style={{ position: "absolute", left: 11, top: 28, bottom: 0, width: 1, background: "linear-gradient(to bottom, var(--border2), transparent)" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
            {EXPERIENCES.map((exp, i) => (
              <div key={i} style={{ display: "flex", gap: 24, position: "relative" }}>
                <div className={`timeline-dot${exp.active ? " active" : ""}`} style={{ position: "absolute", left: -36, borderColor: exp.active ? exp.color : undefined }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: exp.active ? exp.color : "var(--border2)" }} />
                </div>
                <div className="card card-accent" style={{ flex: 1, padding: 28, borderLeft: `3px solid ${exp.color}` }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                        <div style={{ width: 28, height: 28, borderRadius: 6, background: `${exp.color}18`, border: `1px solid ${exp.color}35`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <exp.Icon size={14} style={{ color: exp.color }} />
                        </div>
                        <span style={{ fontFamily: "'Inter',monospace", fontSize: "0.68rem", padding: "2px 8px", borderRadius: 4, background: `${exp.color}18`, color: exp.color, border: `1px solid ${exp.color}35` }}>{exp.type}</span>
                        {exp.active && <span style={{ fontFamily: "'Inter',monospace", fontSize: "0.65rem", padding: "2px 8px", borderRadius: 4, background: "rgba(167,139,250,0.1)", color: "var(--accent)", border: "1px solid rgba(167,139,250,0.25)" }}>RÉCENT</span>}
                      </div>
                      <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.05rem", color: "var(--text)" }}>{exp.role}</h3>
                      <p style={{ color: exp.color, fontSize: "0.85rem", marginTop: 2, fontWeight: 500 }}>{exp.company}</p>
                    </div>
                    <span style={{ fontFamily: "'Inter',monospace", fontSize: "0.75rem", color: "var(--text3)", background: "var(--surface2)", border: "1px solid var(--border)", padding: "4px 10px", borderRadius: 6, whiteSpace: "nowrap" }}>{exp.period}</span>
                  </div>
                  <ul style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                    {exp.bullets.map((b, j) => (
                      <li key={j} style={{ display: "flex", gap: 10, color: "var(--text2)", fontSize: "0.875rem", lineHeight: 1.6 }}>
                        <CheckCircle2 size={14} style={{ color: exp.color, flexShrink: 0, marginTop: 3 }} />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {exp.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Formation */}
        <div>
          <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem", color: "var(--text)", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
            <GraduationCap size={18} style={{ color: "var(--accent)" }} />
            Formation académique
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {EDUCATION.map((edu, i) => (
              <div key={i} className="card" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, borderLeft: `3px solid ${edu.current ? "var(--accent)" : "var(--border2)"}` }}>
                <GraduationCap size={18} style={{ color: edu.current ? "var(--accent)" : "var(--text3)", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, color: "var(--text)", fontFamily: "var(--font-heading)", fontSize: "0.9rem" }}>{edu.degree}</p>
                  <p style={{ fontSize: "0.78rem", color: "var(--text3)", marginTop: 2 }}>{edu.school}</p>
                </div>
                <span style={{ fontSize: "0.75rem", padding: "3px 10px", borderRadius: 50, background: edu.current ? "rgba(167,139,250,0.1)" : "var(--surface2)", color: edu.current ? "var(--accent)" : "var(--text3)", border: `1px solid ${edu.current ? "rgba(167,139,250,0.25)" : "var(--border)"}`, whiteSpace: "nowrap" }}>
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
