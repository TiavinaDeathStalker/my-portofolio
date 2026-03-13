"use client";
import { Code2 } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ padding: "28px 20px", borderTop: "1px solid var(--border)", background: "var(--surface)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
        <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.9rem", color: "var(--text3)", display: "flex", alignItems: "center", gap: 8 }}>
          <Code2 size={15} style={{ color: "var(--accent)" }} />
          <span><span style={{ color: "var(--accent)" }}>T.</span>Ratovonanahary</span>
        </p>
        <p style={{ fontSize: "0.78rem", color: "var(--text3)", fontFamily: "var(--font-body)" }}>
          © {year} — Fianarantsoa, Madagascar
        </p>
        <p style={{ fontSize: "0.78rem", color: "var(--text3)" }}>
          Fullstack JS · DBA Oracle · OCI Certified
        </p>
      </div>
    </footer>
  );
}