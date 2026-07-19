"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase, Mail, MapPin, Sparkles, FileText, Globe,
  Code, Cpu, ShieldAlert, Zap, GitBranch, Terminal,
  ShoppingBag, CreditCard, Truck, RefreshCw, BarChart2, Check,
  Video, Mic, Languages, ClipboardList, Clock, ArrowRight
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Plugin",
    tagline: "Your Career, Supercharged by AI",
    category: "Mobile Career Accelerator",
    status: "Live",
    statusColor: "#059669", // Mature Green
    image: "/plugin.png",
    accentColor: "#0064E0", // Meta Blue
    description:
      "A complete AI-powered job search application. Upload your resume and let Plugin crawl matching positions globally, draft context-aware intro emails, and automate bulk HR outreach. Includes offline tools to source regional employers and chat with a speech-coaching AI agent.",
    features: [
      { icon: Briefcase, text: "AI-powered job crawler across multiple domains" },
      { icon: Mail, text: "Automated bulk email composer & HR compiler" },
      { icon: MapPin, text: "Regional company locator for localized job searches" },
      { icon: Sparkles, text: "Interactive AI for personality and English development" },
      { icon: FileText, text: "Dynamic resume generator and alignment check" },
    ],
    platforms: ["iOS", "Android"],
  },
  {
    id: 2,
    name: "Socket",
    tagline: "Write Code at the Speed of Thought",
    category: "AI Developer Tool",
    status: "Live",
    statusColor: "#059669",
    image: "/socket.png",
    accentColor: "#4F46E5", // Sarvam Indigo
    description:
      "Socket integrates deep context code generation directly inside your workflow. It scans repositories, drafts boilerplates, explains legacy modules, and automatically debugs runtime errors. Perfect for fast-scaling engineering teams.",
    features: [
      { icon: Code, text: "Real-time context-aware code generation" },
      { icon: Cpu, text: "Local syntax processing & structural learning" },
      { icon: ShieldAlert, text: "Automatic bug diagnostics and refactor options" },
      { icon: Zap, text: "Instant script boilerplates for 15+ languages" },
      { icon: GitBranch, text: "Seamless git integrations and diff analysis" },
    ],
    platforms: ["VS Code Extension", "Web Portal", "API Access"],
  },
  {
    id: 3,
    name: "Bazaar",
    tagline: "The Future of E-Commerce",
    category: "Retail Platform",
    status: "Under Development",
    statusColor: "#D97706", // Mature Amber
    image: "/shopping.png",
    accentColor: "#1E293B", // Solid Dark Slate
    description:
      "A next-generation digital marketplace. Features localized search directories, direct shop-owner integrations, AI-based shopper suggestions, and single-click checkouts. Built to help local shops transit to high-speed online vehicles.",
    features: [
      { icon: ShoppingBag, text: "Comprehensive merchant dashboard & shop designer" },
      { icon: CreditCard, text: "One-click secure payment gate integrations" },
      { icon: Truck, text: "Local logistics tracking and dispatch automation" },
      { icon: RefreshCw, text: "AI recommendation systems for buyers" },
      { icon: BarChart2, text: "Real-time revenue metrics and tax filing guides" },
    ],
    platforms: ["Web App", "Merchant Portal", "iOS & Android"],
  },
  {
    id: 4,
    name: "Meet AI",
    tagline: "Intelligent Video Conferences",
    category: "Enterprise AI Assistant",
    status: "Live",
    statusColor: "#059669",
    image: "/meetai.png",
    accentColor: "#0F766E", // Teal
    description:
      "Meet AI connects directly to online video conferences, delivering automated live transcriptions, speaker tracking, and real-time meeting summaries. It automatically highlights actionable tasks and logs them in project boards.",
    features: [
      { icon: Video, text: "Real-time audio transcription with speaker ID" },
      { icon: Mic, text: "AI meeting logs & executive summary composers" },
      { icon: ClipboardList, text: "Action item recognition and CRM updates" },
      { icon: Languages, text: "Real-time translation for 30+ languages" },
      { icon: Clock, text: "Chronological meeting replay with query filters" },
    ],
    platforms: ["Zoom App", "MS Teams", "Google Meet Extension"],
  },
];

export default function Products() {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoplayTimer = useRef(null);

  const resetAutoplay = () => {
    if (autoplayTimer.current) clearInterval(autoplayTimer.current);
    autoplayTimer.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, 6000); // Auto scroll every 6 seconds
  };

  useEffect(() => {
    resetAutoplay();
    return () => {
      if (autoplayTimer.current) clearInterval(autoplayTimer.current);
    };
  }, []);

  const selectProduct = (index) => {
    setActiveIndex(index);
    resetAutoplay();
  };

  const activeProduct = products[activeIndex];

  return (
    <section
      id="products"
      style={{
        padding: "100px 0",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <div className="section-divider" style={{ maxWidth: "800px", marginBottom: "80px" }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label" style={{ display: "inline-flex" }}>
            ✦ Product Showcase
          </div>
          <h2
            style={{
              fontSize: "clamp(30px, 4.5vw, 52px)",
              fontWeight: "800",
              letterSpacing: "-0.03em",
              lineHeight: "1.15",
              color: "var(--text-primary)",
              marginTop: "8px",
            }}
          >
            Digital Engines Built for{" "}
            <span className="solid-text-gradient">Impact</span>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "16px",
              maxWidth: "520px",
              margin: "16px auto 0",
              lineHeight: "1.6",
            }}
          >
            Proprietary products built by Cord to address key organizational, developers, and consumer bottlenecks.
          </p>
        </div>

        {/* Tab Selector with Auto-scroll Indicator */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "12px",
            marginBottom: "48px",
          }}
          className="product-tabs"
        >
          {products.map((p, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={p.id}
                onClick={() => selectProduct(idx)}
                style={{
                  background: "var(--bg-card)",
                  border: isActive ? `1px solid var(--accent-primary)` : "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "16px",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                  outline: "none",
                }}
              >
                <div style={{ fontSize: "15px", fontWeight: "700", color: isActive ? "var(--accent-primary)" : "var(--text-primary)", marginBottom: "4px" }}>
                  {p.name}
                </div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: "500" }}>
                  {p.category}
                </div>

                {/* Progress bar indicator for autoplay */}
                {isActive && (
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 6, ease: "linear" }}
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      height: "3px",
                      background: "var(--accent-primary)",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Product Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="glass-card"
            style={{
              padding: "48px",
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: "48px",
              minHeight: "480px",
              alignItems: "center",
            }}
          >
            {/* Left Content Side */}
            <div>
              {/* Status Header */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: "6px",
                    background: `${activeProduct.statusColor}15`,
                    color: activeProduct.statusColor,
                    fontSize: "11px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    border: `1px solid ${activeProduct.statusColor}25`,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: activeProduct.statusColor,
                      display: "inline-block",
                    }}
                  />
                  {activeProduct.status}
                </span>
                <span style={{ fontSize: "13px", color: "var(--text-muted)", fontWeight: "500" }}>
                  {activeProduct.category}
                </span>
              </div>

              {/* Title & Tagline */}
              <h3 style={{ fontSize: "36px", fontWeight: "800", color: "var(--text-primary)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
                {activeProduct.name}
              </h3>
              <p style={{ fontSize: "16px", color: "var(--accent-primary)", fontWeight: "600", marginBottom: "20px" }}>
                {activeProduct.tagline}
              </p>

              {/* Description */}
              <p style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: "1.7", marginBottom: "32px" }}>
                {activeProduct.description}
              </p>

              {/* Features Grid */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
                {activeProduct.features.map((f, idx) => {
                  const FeatureIcon = f.icon;
                  return (
                    <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                      <div style={{ color: "var(--accent-primary)", marginTop: "2px" }}>
                        <FeatureIcon size={16} />
                      </div>
                      <span style={{ fontSize: "13.5px", color: "var(--text-secondary)", lineHeight: "1.4" }}>
                        {f.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Platform Badges */}
              <div style={{ display: "flex", gap: "8px" }}>
                {activeProduct.platforms.map((p) => (
                  <span
                    key={p}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: "var(--bg-secondary)",
                      border: "1px solid var(--border)",
                      color: "var(--text-secondary)",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Image Side */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "360px",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid var(--border)",
                backgroundColor: "var(--bg-secondary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "90%",
                  height: "90%",
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "var(--card-shadow)",
                }}
              >
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .product-tabs {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          div[style*="grid-template-columns: 1.1fr 0.9fr"] {
            grid-template-columns: 1fr !important;
            padding: 32px 24px !important;
          }
          div[style*="height: 360px"] {
            height: 280px !important;
          }
        }
        @media (max-width: 500px) {
          .product-tabs {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
