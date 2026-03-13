"use client";
import { Github, ImageIcon, BrainCircuit, Map, FileText, ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    Icon: ImageIcon,
    title:    "AI Image Generator App",
    category: "IA · Fullstack",
    color:    "#c084fc",
    desc:     "Application web permettant la génération d'images via l'intégration d'API d'IA générative. Gestion de l'historique, interface réactive et déploiement cloud.",
    tags:     ["Next.js", "PostgreSQL", "API IA", "Prompt Engineering"],
    github:   "https://github.com",
    featured: true,
  },
  {
    Icon: BrainCircuit,
    title:    "Système RAG",
    category: "IA · Architecture",
    color:    "#e879f9",
    desc:     "Architecture Retrieval-Augmented Generation permettant à un LLM de répondre depuis une base de connaissances spécifique. Embeddings + bases vectorielles.",
    tags:     ["RAG", "Embeddings", "Bases vectorielles", "LLM"],
    github:   "https://github.com",
    featured: true,
  },
  {
    Icon: Map,
    title:    "Visite Virtuelle Ambatolahy",
    category: "Fullstack · Web",
    color:    "#a78bfa",
    desc:     "Site de visite virtuelle immersive pour le circuit touristique d'Ambatolahy. Architecture MERN avec navigation géographique.",
    tags:     ["React JS", "Node JS", "Express JS", "MongoDB"],
    github:   null,
    featured: false,
  },
  {
    Icon: FileText,
    title:    "Gestion de Contrats d'Assurance",
    category: "Application Web",
    color:    "#f0abfc",
    desc:     "Application complète de gestion des contrats d'assurances : création, suivi, clients, avec authentification sécurisée et rapports.",
    tags:     ["PHP", "MySQL"],
    github:   null,
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 20px", background: "var(--surface)", position: "relative" }}>
      <div className="orb orb-violet" style={{ width: 450, height: 450, top: "10%", right: "-5%" }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
          <span className="section-label">04 — Projets</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }} className="proj-featured">
          {PROJECTS.filter(p => p.featured).map(p => <ProjectCard key={p.title} project={p} large />)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))", gap: 20 }}>
          {PROJECTS.filter(p => !p.featured).map(p => <ProjectCard key={p.title} project={p} large={false} />)}
        </div>
      </div>
      <style>{`
        .proj-featured { grid-template-columns: 1fr 1fr !important; }
        @media (max-width: 640px) { .proj-featured { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function ProjectCard({ project: p, large }: { project: typeof PROJECTS[0]; large: boolean }) {
  return (
    <div
      className="card"
      style={{ padding: large ? 28 : 22, position: "relative", overflow: "hidden", cursor: "default", transition: "all 0.25s" }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = `${p.color}45`;
        (e.currentTarget as HTMLElement).style.boxShadow   = `0 20px 60px ${p.color}12`;
        (e.currentTarget as HTMLElement).style.transform   = "translateY(-4px)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLElement).style.boxShadow   = "none";
        (e.currentTarget as HTMLElement).style.transform   = "translateY(0)";
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${p.color},transparent)` }} />
      <div style={{ position: "absolute", top: -30, right: -30, width: 100, height: 100, borderRadius: "50%", background: p.color, filter: "blur(40px)", opacity: 0.07 }} />

      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <div style={{ width: large ? 44 : 36, height: large ? 44 : 36, borderRadius: 10, background: `${p.color}15`, border: `1px solid ${p.color}30`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
              <p.Icon size={large ? 20 : 16} style={{ color: p.color }} />
            </div>
            <span style={{ fontFamily: "'Inter',monospace", fontSize: "0.68rem", color: p.color, background: `${p.color}14`, border: `1px solid ${p.color}28`, padding: "3px 8px", borderRadius: 4 }}>{p.category}</span>
          </div>
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer"
              style={{ width: 34, height: 34, borderRadius: 8, background: "var(--surface2)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text3)", transition: "color 0.2s", textDecoration: "none" }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "var(--text3)")}
            >
              <Github size={15} />
            </a>
          )}
        </div>
        <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: large ? "1.1rem" : "0.95rem", color: "var(--text)", marginBottom: 10 }}>{p.title}</h3>
        <p style={{ fontSize: "0.85rem", color: "var(--text2)", lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
      </div>
    </div>
  );
}
