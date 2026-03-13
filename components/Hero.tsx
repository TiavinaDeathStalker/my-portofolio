"use client";
import { useEffect, useState, useRef } from "react";
import { Mail, Phone, MapPin, ArrowDown, Zap, Database, Cloud, Code2, Layers, Terminal } from "lucide-react";

/* ── Typewriter hook ── */
function useTypewriter(words: string[], speed = 60, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx]     = useState(0);
  const [charIdx, setCharIdx]     = useState(0);
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx));
        setCharIdx(c => c + 1);
      }, speed);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx >= 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx));
        setCharIdx(c => c - 1);
      }, speed / 2);
    } else {
      setDeleting(false);
      setWordIdx(i => (i + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return displayed;
}

/* ── Counter hook ── */
function useCounter(target: number, duration = 1200, started: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); }
      else setVal(start);
    }, 16);
    return () => clearInterval(t);
  }, [target, duration, started]);
  return val;
}

/* ── Stat card with counter ── */
function StatCard({ n, suffix, label, started }: { n: number; suffix: string; label: string; started: boolean }) {
  const val = useCounter(n, 1000, started);
  return (
    <div style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 14px", textAlign: "center" }}>
      <p style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.4rem", color: "var(--accent)", lineHeight: 1 }}>
        {val}{suffix}
      </p>
      <p style={{ fontSize: "0.68rem", color: "var(--text3)", marginTop: 3 }}>{label}</p>
    </div>
  );
}

export default function Hero() {
  const roles = [
    "Fullstack JS Developer",
    "DBA Oracle Certifié",
    "Cloud OCI Architect",
    "IA & RAG Enthusiast",
  ];
  const typed = useTypewriter(roles, 55, 2000);

  const [step, setStep] = useState(0);
  useEffect(() => {
    const timers = [100, 350, 600, 850, 1100, 1400].map((ms, i) =>
      setTimeout(() => setStep(i + 1), ms)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const show = (n: number) => ({
    opacity:   step >= n ? 1 : 0,
    transform: step >= n ? "translateY(0)" : "translateY(22px)",
    transition: "opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1)",
  });

  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 20px 60px", overflow: "hidden" }}>

      {/* ── Aurora background ── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "-20%", left: "-10%",
          width: "70%", height: "70%", borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(167,139,250,0.18) 0%, transparent 65%)",
          animation: "aurora1 8s ease-in-out infinite alternate",
        }} />
        <div style={{
          position: "absolute", bottom: "-15%", right: "-5%",
          width: "60%", height: "60%", borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(192,132,252,0.14) 0%, transparent 65%)",
          animation: "aurora2 10s ease-in-out infinite alternate",
        }} />
        <div style={{
          position: "absolute", top: "40%", right: "20%",
          width: "35%", height: "35%", borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(232,121,249,0.1) 0%, transparent 65%)",
          animation: "aurora3 12s ease-in-out infinite alternate",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(167,139,250,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }} />
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="hero-grid">

          {/* ── Left ── */}
          <div>
            <div style={{ ...show(1), display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.25)", borderRadius: 50, marginBottom: 28 }}>
              <Zap size={12} style={{ color: "var(--accent)" }} />
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em" }}>DISPONIBLE IMMÉDIATEMENT</span>
            </div>

            <h1 style={{ ...show(2), fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.08, marginBottom: 20, letterSpacing: "-0.03em" }}>
              Tiavinirina<br />
              <span style={{
                background: "linear-gradient(135deg, #a78bfa 0%, #e879f9 50%, #c084fc 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "shimmer-grad 4s linear infinite",
              }}>
                Ratovonanahary
              </span>
            </h1>

            <div style={{ ...show(3), marginBottom: 24, height: 28, display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: "1rem", color: "var(--accent2)", fontWeight: 600, fontFamily: "var(--font-heading)" }}>
                {typed}
              </span>
              <span style={{
                display: "inline-block", width: 2, height: "1.1em",
                background: "var(--accent2)", marginLeft: 2, verticalAlign: "middle",
                animation: "blink 1s step-end infinite",
              }} />
            </div>

            <p style={{ ...show(3), color: "var(--text2)", lineHeight: 1.75, maxWidth: 460, marginBottom: 36, fontSize: "0.95rem" }}>
              Passionné par l'écosystème JavaScript moderne et la gestion de données.
              Expert <strong style={{ color: "var(--text)" }}>React / Next.js</strong> et{" "}
              <strong style={{ color: "var(--text)" }}>Node.js</strong>. Triple certifié{" "}
              <strong style={{ color: "var(--gold)" }}>Oracle Cloud Infrastructure 2025</strong>.
            </p>

            <div style={{ ...show(4), display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 36 }}>
              <a href="#projects" className="btn-primary"><Code2 size={15} /> Voir mes projets</a>
              <a href="#contact"  className="btn-outline"><Mail size={15} /> Me contacter</a>
            </div>

            <div style={{ ...show(5), display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { icon: <Mail size={14} />,   text: "tiavinaratovonanahary@gmail.com", href: "mailto:tiavinaratovonanahary@gmail.com" },
                { icon: <Phone size={14} />,  text: "+261 38 05 143 52",               href: "tel:+261380514352" },
                { icon: <MapPin size={14} />, text: "Fianarantsoa, Madagascar",        href: null },
              ].map((item, i) =>
                item.href
                  ? <a key={i} href={item.href} style={{ color: "var(--text3)", display: "inline-flex", alignItems: "center", gap: 8, fontSize: "0.8rem", textDecoration: "none", transition: "color .2s", width: "fit-content" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                      onMouseLeave={e => (e.currentTarget.style.color = "var(--text3)")}
                    >{item.icon}{item.text}</a>
                  : <span key={i} style={{ color: "var(--text3)", display: "inline-flex", alignItems: "center", gap: 8, fontSize: "0.8rem" }}>{item.icon}{item.text}</span>
              )}
            </div>
          </div>

          {/* ── Right card ── */}
          <div style={{ ...show(4), display: "flex", justifyContent: "center" }} className="hero-card-wrap">
            <div style={{ position: "relative", width: "100%", maxWidth: 380 }}>
              <div style={{ position: "absolute", inset: -24, background: "radial-gradient(ellipse, rgba(167,139,250,0.18) 0%, transparent 70%)", borderRadius: 32 }} />
              <div className="card" style={{ position: "relative", padding: 28, borderColor: "rgba(167,139,250,0.25)", animation: step >= 4 ? "card-float 5s ease-in-out infinite" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid var(--border)" }}>
                  <div style={{ width: 50, height: 50, borderRadius: "50%", background: "linear-gradient(135deg,var(--accent),var(--accent3))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.3rem", color: "var(--bg)", flexShrink: 0 }}>T</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, color: "var(--text)", fontSize: "0.95rem" }}>Tiavinirina N.</p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text3)" }}>Fianarantsoa, Madagascar</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", display: "block", animation: "pulse-dot 2s infinite" }} />
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", color: "var(--accent)", fontWeight: 600 }}>Dispo</span>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                  <StatCard n={2}  suffix="+" label="Ans d'expérience" started={step >= 5} />
                  <StatCard n={3}  suffix="×" label="Certif. OCI 2025" started={step >= 5} />
                  <StatCard n={5}  suffix="+" label="Projets réalisés" started={step >= 5} />
                  <StatCard n={10} suffix="+" label="Technologies"     started={step >= 5} />
                </div>

                <p style={{ fontSize: "0.68rem", color: "var(--text3)", fontFamily: "var(--font-body)", fontWeight: 600, letterSpacing: "0.12em", marginBottom: 10 }}>STACK PRINCIPALE</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {[
                    { label: "React",      Icon: Layers   },
                    { label: "Next.js",    Icon: Zap      },
                    { label: "Node.js",    Icon: Terminal },
                    { label: "Oracle 19c", Icon: Database },
                    { label: "Docker",     Icon: Cloud    },
                    { label: "OCI",        Icon: Cloud    },
                  ].map(({ label, Icon }, i) => (
                    <span key={label} className="tag" style={{
                      color: "var(--accent)", borderColor: "rgba(167,139,250,0.2)",
                      background: "rgba(167,139,250,0.08)", display: "inline-flex", alignItems: "center", gap: 4,
                      opacity: step >= 6 ? 1 : 0,
                      transform: step >= 6 ? "scale(1)" : "scale(0.8)",
                      transition: `opacity 0.3s ${i * 0.07}s, transform 0.3s ${i * 0.07}s`,
                    }}>
                      <Icon size={10} />{label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ ...show(6), textAlign: "center", marginTop: 60 }}>
          <a href="#about" style={{ color: "var(--text3)", display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 6, textDecoration: "none", fontSize: "0.72rem", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }}>
            <span>SCROLL</span>
            <ArrowDown size={18} style={{ animation: "bounce-arrow 2s ease-in-out infinite" }} />
          </a>
        </div>
      </div>

      <style>{`
        .hero-grid { grid-template-columns: 1fr 1fr !important; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-card-wrap { margin-top: 8px; }
        }
        @keyframes aurora1 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(5%,8%) scale(1.15); }
        }
        @keyframes aurora2 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(-6%,-5%) scale(1.2); }
        }
        @keyframes aurora3 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(8%,-10%) scale(1.1); }
        }
        @keyframes shimmer-grad {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes card-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes bounce-arrow {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(5px); }
        }
      `}</style>
    </section>
  );
}