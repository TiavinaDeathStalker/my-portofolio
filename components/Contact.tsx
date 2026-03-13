"use client";
import { Mail, Phone, MapPin, Github, ArrowRight, Rocket, Send } from "lucide-react";

const CONTACTS = [
  { Icon: Mail,   label: "Email",        value: "tiavinaratovonanahary@gmail.com", href: "mailto:tiavinaratovonanahary@gmail.com", color: "var(--accent)"  },
  { Icon: Phone,  label: "Téléphone",    value: "+261 38 05 143 52",               href: "tel:+261380514352",                    color: "var(--accent2)" },
  { Icon: MapPin, label: "Localisation", value: "Fianarantsoa, Madagascar",        href: null,                                   color: "var(--accent3)" },
  { Icon: Github, label: "GitHub",       value: "github.com/ton-username",         href: "https://github.com",                   color: "var(--gold)"    },
];

const LANGS = [
  { code: "MG", lang: "Malagasy", level: "Natif" },
  { code: "FR", lang: "Français", level: "Avancé" },
  { code: "EN", lang: "Anglais",  level: "Intermédiaire" },
];

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "100px 20px", position: "relative" }}>
      <div className="orb orb-violet" style={{ width: 500, height: 500, bottom: "-10%", left: "-8%", opacity: 0.6 }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
          <span className="section-label">05 — Contact</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }} className="contact-grid">
          {/* Left */}
          <div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>
              Construisons quelque chose<br />
              <span className="gradient-text">ensemble</span>
              <Rocket size={28} style={{ display: "inline", marginLeft: 10, verticalAlign: "middle", color: "var(--accent2)" }} />
            </h2>
            <p style={{ color: "var(--text2)", lineHeight: 1.8, marginBottom: 40, fontSize: "0.95rem" }}>
              Disponible immédiatement pour des missions freelance, collaborations ou un poste en CDI/CDD. Remote ou sur place à Madagascar.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {CONTACTS.map(({ Icon, label, value, href, color }) =>
                href ? (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                    className="card"
                    style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, textDecoration: "none", transition: "all 0.25s" }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = `${color}50`)}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
                  >
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: `${color}14`, border: `1px solid ${color}28`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: "0.68rem", color: "var(--text3)", fontFamily: "'Inter',monospace", letterSpacing: "0.08em" }}>{label.toUpperCase()}</p>
                      <p style={{ fontSize: "0.85rem", color: "var(--text)", fontWeight: 500, marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</p>
                    </div>
                    <ArrowRight size={14} style={{ color: "var(--text3)", flexShrink: 0 }} />
                  </a>
                ) : (
                  <div key={label} className="card" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: `${color}14`, border: `1px solid ${color}28`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div>
                      <p style={{ fontSize: "0.68rem", color: "var(--text3)", fontFamily: "'Inter',monospace", letterSpacing: "0.08em" }}>{label.toUpperCase()}</p>
                      <p style={{ fontSize: "0.85rem", color: "var(--text)", fontWeight: 500, marginTop: 2 }}>{value}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Right CTA */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -32, background: "radial-gradient(ellipse, rgba(167,139,250,0.1) 0%, transparent 70%)", borderRadius: 32 }} />
            <div className="card" style={{ position: "relative", padding: 36, textAlign: "center", borderColor: "rgba(167,139,250,0.2)" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg,var(--accent),var(--accent3))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.6rem", color: "var(--bg)", margin: "0 auto 20px" }}>T</div>

              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 14px", background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.25)", borderRadius: 50, marginBottom: 16 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", animation: "pulse-dot 2s infinite", display: "block" }} />
                <span style={{ fontFamily: "'Inter',monospace", fontSize: "0.68rem", color: "var(--accent)", letterSpacing: "0.1em" }}>DISPONIBLE MAINTENANT</span>
              </div>

              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.3rem", color: "var(--text)", marginBottom: 10, lineHeight: 1.3 }}>Prêt pour de nouveaux défis</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: 28 }}>
                Fullstack JS · DBA Oracle · Cloud OCI<br />
                Freelance · CDI · CDD — Remote ou sur place
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <a href="mailto:tiavinaratovonanahary@gmail.com" className="btn-primary" style={{ justifyContent: "center" }}>
                  <Send size={15} /> Envoyer un email
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ justifyContent: "center" }}>
                  <Github size={15} /> Voir mon GitHub
                </a>
              </div>

              <div style={{ marginTop: 28, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
                <p style={{ fontSize: "0.68rem", color: "var(--text3)", fontFamily: "'Inter',monospace", letterSpacing: "0.1em", marginBottom: 10 }}>LANGUES</p>
                <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
                  {LANGS.map(l => (
                <span key={l.lang} style={{
                    fontSize: "0.8rem", color: "var(--text2)",
                    background: "var(--surface2)", padding: "6px 12px",
                    borderRadius: 8, border: "1px solid var(--border)",
                    display: "inline-flex", alignItems: "center", gap: 8
                }}>
                    <span style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.65rem",
                    letterSpacing: "0.08em",
                    color: "var(--bg)",
                    background: "var(--accent)",
                    padding: "2px 6px",
                    borderRadius: 4,
                    lineHeight: 1.4,
                    }}>
                    {l.code}
                    </span>
                    {l.lang}
                    <span style={{ color: "var(--text3)", fontSize: "0.72rem" }}>· {l.level}</span>
                </span>
                ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .contact-grid { grid-template-columns: 1fr 1fr !important; }
        @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
