"use client";
import { GraduationCap, Cloud, Award } from "lucide-react";

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 20px", position: "relative" }}>
      <div className="orb orb-purple" style={{ width: 400, height: 400, top: 0, right: "5%", opacity: 0.6 }} />
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
          <span className="section-label">01 — À propos</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        {/* ── Grille principale : texte gauche / photo droite ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start", marginBottom: 64 }} className="about-main-grid">

          {/* ── Colonne gauche : texte ── */}
          <div>
            <h2 className="section-title" style={{ marginBottom: 24 }}>
              Un développeur qui aime<br />
              <span className="gradient-text">construire & optimiser</span>
            </h2>
            <p style={{ color: "var(--text2)", lineHeight: 1.8, marginBottom: 16, fontSize: "0.95rem" }}>
              Actuellement en <strong style={{ color: "var(--text)" }}>Master 2 d'Informatique à l'ENI Madagascar</strong>, je combine une double expertise en développement web fullstack JavaScript et en administration de bases de données Oracle.
            </p>
            <p style={{ color: "var(--text2)", lineHeight: 1.8, marginBottom: 16, fontSize: "0.95rem" }}>
              Côté web, je maîtrise l'ensemble du stack JS — des interfaces dynamiques en <strong style={{ color: "var(--accent)" }}>React / Next.js</strong> aux APIs backend robustes avec <strong style={{ color: "var(--accent)" }}>Node.js / Express</strong>, en passant par l'intégration de systèmes d'IA générative (RAG, embeddings, LLMs).
            </p>
            <p style={{ color: "var(--text2)", lineHeight: 1.8, fontSize: "0.95rem" }}>
              Côté données & Cloud, je suis <strong style={{ color: "var(--gold)" }}>triple certifié Oracle Cloud Infrastructure 2025</strong> avec une expérience pratique sur Oracle 19c, RMAN, PL/SQL, Oracle APEX et OCI.
            </p>

            {/* Langues */}
            <div style={{ marginTop: 32, display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                { code: "MG", lang: "Malagasy", level: "Natif",         color: "var(--accent)"  },
                { code: "FR", lang: "Français", level: "Avancé",        color: "var(--accent2)" },
                { code: "EN", lang: "Anglais",  level: "Intermédiaire", color: "var(--accent3)" },
              ].map(l => (
                <div key={l.lang} style={{ padding: "8px 16px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{
                    fontFamily: "var(--font-body)", fontWeight: 700,
                    fontSize: "0.65rem", letterSpacing: "0.08em",
                    color: "var(--bg)", background: l.color,
                    padding: "2px 6px", borderRadius: 4, lineHeight: 1.4,
                  }}>{l.code}</span>
                  <span style={{ fontWeight: 600, color: l.color, fontSize: "0.85rem" }}>{l.lang}</span>
                  <span style={{ color: "var(--text3)", fontSize: "0.78rem" }}>· {l.level}</span>
                </div>
              ))}
            </div>

            {/* Formations & certifs */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 36 }}>
              {[
                { Icon: GraduationCap, title: "Master 2 en Informatique",      sub: "ENI Madagascar — En cours",  color: "var(--accent)"  },
                { Icon: GraduationCap, title: "Licence en Informatique",        sub: "ENI Madagascar — 2023/2024", color: "var(--accent2)" },
                { Icon: Cloud,         title: "OCI Foundations Associate",      sub: "Oracle Cloud 2025",          color: "var(--gold)"    },
                { Icon: Cloud,         title: "OCI Architect Associate",        sub: "Oracle Cloud 2025",          color: "var(--gold)"    },
                { Icon: Award,         title: "Autonomous Database Specialist", sub: "Oracle Cloud 2025",          color: "var(--gold)"    },
              ].map(({ Icon, title, sub, color }) => (
                <div key={title} className="card card-accent" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}15`, border: `1px solid ${color}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text)", fontFamily: "var(--font-heading)" }}>{title}</p>
                    <p style={{ fontSize: "0.73rem", color, marginTop: 2 }}>{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Colonne droite : grande photo ── */}
          <div style={{ position: "sticky", top: 100 }}>
            <div style={{ position: "relative" }}>
              {/* Glow derrière la photo */}
              <div style={{
                position: "absolute", inset: -20,
                background: "radial-gradient(ellipse, rgba(167,139,250,0.2) 0%, transparent 70%)",
                borderRadius: 28, zIndex: 0,
              }} />

              {/* Cadre photo */}
              <div style={{
                position: "relative", zIndex: 1,
                borderRadius: 24,
                overflow: "hidden",
                border: "1px solid rgba(167,139,250,0.2)",
                aspectRatio: "4/5",
              }}>
                <img
                  src="/Tiavina Pro.png"
                  alt="Tiavinirina Ratovonanahary"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    display: "block",
                  }}
                />
                {/* Overlay dégradé bas */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  height: "40%",
                  background: "linear-gradient(to top, rgba(7,5,15,0.85) 0%, transparent 100%)",
                }} />
                {/* Badge nom sur la photo */}
                <div style={{
                  position: "absolute", bottom: 20, left: 20, right: 20,
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                }}>
                  <div>
                    <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem", color: "#fff" }}>
                      Tiavinirina Ratovonanahary
                    </p>
                    <p style={{ fontSize: "0.78rem", color: "var(--accent)", marginTop: 3 }}>
                      Fianarantsoa, Madagascar
                    </p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(167,139,250,0.15)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 50, padding: "4px 10px" }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", display: "block", animation: "pulse-dot 2s infinite" }} />
                    <span style={{ fontSize: "0.68rem", color: "var(--accent)", fontFamily: "var(--font-body)", fontWeight: 600, letterSpacing: "0.08em" }}>DISPONIBLE</span>
                  </div>
                </div>
              </div>

              {/* Badge flottant OCI */}
              <div style={{
                position: "absolute", top: -16, right: -16, zIndex: 2,
                background: "var(--surface2)", border: "1px solid var(--gold)",
                borderRadius: 12, padding: "8px 14px",
                display: "flex", alignItems: "center", gap: 8,
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}>
                <Cloud size={14} style={{ color: "var(--gold)" }} />
                <span style={{ fontSize: "0.72rem", fontFamily: "var(--font-body)", fontWeight: 600, color: "var(--gold)" }}>OCI Certified ×3</span>
              </div>

              {/* Badge flottant Master */}
              <div style={{
                position: "absolute", bottom: 80, left: -20, zIndex: 2,
                background: "var(--surface2)", border: "1px solid rgba(167,139,250,0.3)",
                borderRadius: 12, padding: "8px 14px",
                display: "flex", alignItems: "center", gap: 8,
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}>
                <GraduationCap size={14} style={{ color: "var(--accent)" }} />
                <span style={{ fontSize: "0.72rem", fontFamily: "var(--font-body)", fontWeight: 600, color: "var(--accent)" }}>Master 2 ENI</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-main-grid { grid-template-columns: 1fr 1fr !important; }
        @media (max-width: 768px) {
          .about-main-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}