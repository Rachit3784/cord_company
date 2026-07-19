"use client";
import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, Award, Clock } from "lucide-react";

// Real vector-inspired logo icons
const partners = [
  {
    name: "Amarbite",
    description: "Food Delivery Partner",
    color: "#EA580C",
    logoSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    name: "Zendra DB",
    description: "Cloud Data Architect",
    color: "#2563EB",
    logoSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    description: "Backend as a Service",
    color: "#10B981",
    logoSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    name: "Oracle",
    description: "Database Systems",
    color: "#DC2626",
    logoSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <ellipse cx="12" cy="12" rx="10" ry="6" />
      </svg>
    ),
  },
  {
    name: "Sarvam AI",
    description: "Language Models Provider",
    color: "#6366F1",
    logoSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M12 6v12M6 12h12" />
      </svg>
    ),
  },
  {
    name: "Adidas",
    description: "Global Athletic Retailer",
    color: "#0F172A",
    logoSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M4 20l4-12M10 20l4-15M16 20l4-18" />
      </svg>
    ),
  },
  {
    name: "CourierCrok",
    description: "Logistics Orchestrator",
    color: "#059669",
    logoSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    name: "Stripe",
    description: "Payment Infrastructure",
    color: "#4F46E5",
    logoSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    name: "RevenueCat",
    description: "Subscription Management",
    color: "#F59E0B",
    logoSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
  },
];

const row1 = [...partners, ...partners];
const row2 = [...partners.slice(4), ...partners, ...partners.slice(0, 4)];

function PartnerBadge({ partner }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "14px",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "14px",
        padding: "14px 24px",
        whiteSpace: "nowrap",
        transition: "all 0.3s ease",
        cursor: "default",
        margin: "0 8px",
        flexShrink: 0,
        boxShadow: "var(--card-shadow)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--accent-primary)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "10px",
          background: "var(--bg-secondary)",
          color: partner.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {partner.logoSvg}
      </div>
      <div>
        <div
          style={{
            fontSize: "14px",
            fontWeight: "700",
            color: "var(--text-primary)",
            lineHeight: 1,
            marginBottom: "4px",
          }}
        >
          {partner.name}
        </div>
        <div
          style={{
            fontSize: "11px",
            color: "var(--text-muted)",
            fontWeight: "500",
          }}
        >
          {partner.description}
        </div>
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <section
      id="partners"
      style={{
        padding: "100px 0",
        overflow: "hidden",
        position: "relative",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <div className="section-divider" style={{ maxWidth: "800px", marginBottom: "80px" }} />

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "64px",
          padding: "0 24px",
        }}
      >
        <div className="section-label" style={{ display: "inline-flex" }}>
          ✦ Integration Partners
        </div>
        <h2
          style={{
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: "800",
            letterSpacing: "-0.03em",
            lineHeight: "1.1",
            color: "var(--text-primary)",
            marginTop: "8px",
          }}
        >
          Seamless Infrastructure{" "}
          <span className="solid-text-gradient">Integrations</span>
        </h2>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "16px",
            maxWidth: "480px",
            margin: "14px auto 0",
            lineHeight: "1.65",
          }}
        >
          We architect digital platforms connected directly to industry-standard data, payment, and AI pipelines.
        </p>
      </div>

      {/* Row 1 - Left to Right ticker */}
      <div
        style={{
          position: "relative",
          marginBottom: "18px",
          display: "flex",
          width: "100%",
        }}
      >
        {/* Shadowed edge fades */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "140px",
            background: "linear-gradient(90deg, var(--bg-primary), transparent)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "140px",
            background: "linear-gradient(-90deg, var(--bg-primary), transparent)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            display: "flex",
            width: "max-content",
            willChange: "transform",
          }}
          className="animate-ticker"
        >
          {row1.map((p, idx) => (
            <PartnerBadge key={`r1-${idx}`} partner={p} />
          ))}
        </div>
      </div>

      {/* Row 2 - Right to Left ticker */}
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "140px",
            background: "linear-gradient(90deg, var(--bg-primary), transparent)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "140px",
            background: "linear-gradient(-90deg, var(--bg-primary), transparent)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            display: "flex",
            width: "max-content",
            willChange: "transform",
            animation: "ticker 48s linear infinite reverse",
          }}
        >
          {row2.map((p, idx) => (
            <PartnerBadge key={`r2-${idx}`} partner={p} />
          ))}
        </div>
      </div>

      {/* Credentials */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          marginTop: "60px",
          padding: "0 24px",
          flexWrap: "wrap",
        }}
      >
        {[
          { icon: ShieldCheck, text: "Authorized Integration Architect" },
          { icon: Award, text: "Verified Developer Status" },
          { icon: Clock, text: "Continuous Monitoring SLAs" },
        ].map((c, i) => {
          const CredIcon = c.icon;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--text-secondary)",
                fontSize: "13px",
                fontWeight: "500",
              }}
            >
              <CredIcon size={16} style={{ color: "var(--accent-primary)" }} />
              <span>{c.text}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
