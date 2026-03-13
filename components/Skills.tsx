"use client";
import { Monitor, Server, Database, Brain, Wrench, Cloud, Award } from "lucide-react";

const GROUPS = [
  {
    Icon: Monitor,
    title: "Frontend",
    color: "#a78bfa",
    skills: [
      { name: "React.js",          pct: 90 },
      { name: "Next.js",           pct: 88 },
      { name: "TypeScript",        pct: 82 },
      { name: "JavaScript ES6+",   pct: 92 },
      { name: "HTML5 / CSS3",      pct: 95 },
      { name: "Responsive Design", pct: 90 },
    ],
  },
  {
    Icon: Server,
    title: "Backend & BDD",
    color: "#c084fc",
    skills: [
      { name: "Node.js",    pct: 85 },
      { name: "Express.js", pct: 84 },
      { name: "PHP",        pct: 72 },
      { name: "MySQL",      pct: 80 },
      { name: "MongoDB",    pct: 78 },
      { name: "PostgreSQL", pct: 74 },
    ],
  },
  {
    Icon: Database,
    title: "Oracle & Cloud",
    color: "#f0abfc",
    skills: [
      { name: "Oracle 19c",    pct: 86 },
      { name: "PL/SQL",        pct: 82 },
      { name: "RMAN",          pct: 80 },
      { name: "Oracle APEX",   pct: 75 },
      { name: "OCI",           pct: 78 },
      { name: "Autonomous DB", pct: 74 },
    ],
  },
  {
    Icon: Brain,
    title: "IA & Automatisation",
    color: "#e879f9",
    skills: [
      { name: "RAG Architecture",    pct: 78 },
      { name: "Embeddings",          pct: 74 },
      { name: "API IA (OpenAI…)",    pct: 82 },
      { name: "Prompt Engineering",  pct: 80 },
      { name: "n8n (notions)",       pct: 55 },
    ],
  },
  {
    Icon: Wrench,
    title: "DevOps & Outils",
    color: "#a78bfa",
    skills: [
      { name: "Docker",       pct: 76 },
      { name: "Linux / Bash", pct: 80 },
      { name: "Nginx",        pct: 70 },
      { name: "Git / GitHub", pct: 90 },
      { name: "VMware",       pct: 65 },
    ],
  },
];

const CERTS = [
  { title: "Foundations Associate",        desc: "Concepts fondamentaux du Cloud public" },
  { title: "OCI Architect Associate",      desc: "Solutions d'infrastructure résilientes sur OCI" },
  { title: "Autonomous Database Specialist",desc: "Déploiement et gestion de bases autonomes" },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 20px", background: "var(--surface)", position: "relative" }}>
      <div className="orb orb-violet" style={{ width: 500, height: 500, bottom: 0, left: "-5%", opacity: 0.5 }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
          <span className="section-label">02 — Compétences</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {GROUPS.map(({ Icon, title, color, skills }) => (
            <div key={title} className="card card-accent" style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${color}15`, border: `1px solid ${color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={16} style={{ color }} />
                </div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.95rem", color: "var(--text)" }}>{title}</h3>
                <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${color}40,transparent)` }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {skills.map(s => (
                  <div key={s.name}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontSize: "0.8rem", color: "var(--text2)" }}>{s.name}</span>
                      <span style={{ fontSize: "0.72rem", color: "var(--text3)", fontFamily: "'Inter',monospace" }}>{s.pct}%</span>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-bar-fill" style={{ width: `${s.pct}%`, background: `linear-gradient(90deg, ${color}80, ${color})` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div style={{ marginTop: 56 }}>
          <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem", color: "var(--text)", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
            <Award size={18} style={{ color: "var(--gold)" }} />
            Certifications Oracle Cloud Infrastructure 2025
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
            {CERTS.map(c => (
              <div key={c.title} className="card" style={{ padding: "18px 20px", borderTop: "2px solid var(--gold)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <Cloud size={15} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.85rem", color: "var(--gold)" }}>{c.title}</p>
                </div>
                <p style={{ fontSize: "0.78rem", color: "var(--text3)" }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
