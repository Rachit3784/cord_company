"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Flag, BookOpen, Layers, Globe, Calendar } from "lucide-react";

const milestones = [
  {
    id: 0,
    title: "Q1 2024 - Studio Founded",
    description: "Cord was established with a focus on helping local brick-and-mortar stores, shop owners, and schools convert their physical business assets into modern online vehicles.",
    icon: Flag,
    tags: ["Legacy Migration", "Custom Web Development", "Small Business Tech"],
  },
  {
    id: 1,
    title: "Q3 2024 - Educational Expansion",
    description: "Launched mobile portal management systems for schools and regional colleges, allowing digital assignment delivery and instant communications.",
    icon: BookOpen,
    tags: ["Custom App Portals", "LMS Integration", "Push Notifications"],
  },
  {
    id: 2,
    title: "Q2 2025 - Product Incubation",
    description: "Shipped the alpha version of Plugin, our career engine, and designed Socket, our offline-capable AI code assistant to speed up delivery rates.",
    icon: Layers,
    tags: ["Product Innovation", "AI Integrations", "Developer Toolkits"],
  },
  {
    id: 3,
    title: "Q1 2026 - Enterprise Scale",
    description: "Grew our client base to 50+ global accounts. Scaling Bazaar to support regional retailers, and deploying Meet AI for virtual enterprise workspaces.",
    icon: Globe,
    tags: ["Enterprise SaaS", "E-Commerce Engines", "Meeting Intelligence"],
  },
];

export default function About() {
  const [progress, setProgress] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [isMobile, setIsMobile] = useState(false);
  const [isHoveredId, setIsHoveredId] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  // Monitor resize to set mobile flag
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Smooth crawling effect
  useEffect(() => {
    if (isPaused || isHoveredId !== null) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        let next = prev + 0.3 * direction;
        if (next >= 100) {
          next = 100;
          setDirection(-1);
        } else if (next <= 0) {
          next = 0;
          setDirection(1);
        }
        return next;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [direction, isPaused, isHoveredId]);

  // Active milestone based on progress
  const activeId = isHoveredId !== null ? isHoveredId : Math.min(3, Math.floor(progress / 25));

  // Grid coordinates mapping for snake travel in a 2x2 grid (represented as 0 to 100 viewBox)
  // Milestone 0 (top-left): col 1, row 1. Center of cell is around (25, 25)
  // Milestone 1 (top-right): col 2, row 1. Center of cell is around (75, 25)
  // Milestone 2 (bottom-right): col 2, row 2. Center of cell is around (75, 75)
  // Milestone 3 (bottom-left): col 1, row 2. Center of cell is around (25, 75)
  
  const getGridStyle = (id) => {
    if (id === 0) return { gridColumn: 1, gridRow: 1 };
    if (id === 1) return { gridColumn: 2, gridRow: 1 };
    if (id === 2) return { gridColumn: 2, gridRow: 2 };
    if (id === 3) return { gridColumn: 1, gridRow: 2 };
    return {};
  };

  const getMilestoneTrigger = (id) => {
    if (id === 0) return 12.5;
    if (id === 1) return 37.5;
    if (id === 2) return 62.5;
    if (id === 3) return 87.5;
    return 0;
  };

  const handleMilestoneClick = (id) => {
    const trigger = getMilestoneTrigger(id);
    setProgress(trigger);
    setIsHoveredId(null);
  };

  return (
    <section
      id="about"
      style={{
        padding: "80px 0 120px",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <div className="section-label" style={{ display: "inline-flex" }}>
            ✦ Our Journey
          </div>
          <h2
            style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: "900",
              letterSpacing: "-0.03em",
              lineHeight: "1.1",
              color: "var(--text-primary)",
              marginTop: "8px",
            }}
          >
            Two Years of Digital{" "}
            <span className="solid-text-gradient">Evolution</span>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "17px",
              maxWidth: "580px",
              margin: "18px auto 0",
              lineHeight: "1.65",
            }}
          >
            We have spent the last 24 months refining workflows, scaling applications, and building modern systems.
          </p>
        </div>

        {/* Timeline Path Display */}
        {!isMobile ? (
          /* Desktop Snake Layout */
          <div style={{ position: "relative", width: "100%", maxWidth: "960px", margin: "0 auto" }}>
            
            {/* SVG Background Snake Path */}
            <svg
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 1,
              }}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="snakeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--accent-primary)" />
                  <stop offset="100%" stopColor="var(--accent-secondary)" />
                </linearGradient>
                <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Base grey line */}
              <path
                d="M 25,25 L 60,25 Q 75,25 75,40 L 75,60 Q 75,75 60,75 L 25,75"
                fill="none"
                stroke="var(--border)"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Active animated glowing line */}
              <motion.path
                d="M 25,25 L 60,25 Q 75,25 75,40 L 75,60 Q 75,75 60,75 L 25,75"
                fill="none"
                stroke="url(#snakeGradient)"
                strokeWidth="5"
                strokeLinecap="round"
                filter="url(#neonGlow)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: progress / 100 }}
                transition={{ ease: "linear", duration: 0.1 }}
              />
            </svg>

            {/* 2x2 Grid of Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "80px 100px",
                position: "relative",
                zIndex: 2,
              }}
            >
              {milestones.map((m) => {
                const isCurrent = activeId === m.id;
                const MilestoneIcon = m.icon;

                return (
                  <motion.div
                    key={m.id}
                    onClick={() => handleMilestoneClick(m.id)}
                    onMouseEnter={() => setIsHoveredId(m.id)}
                    onMouseLeave={() => setIsHoveredId(null)}
                    style={{
                      ...getGridStyle(m.id),
                      cursor: "pointer",
                      position: "relative",
                    }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    {/* Floating timeline node circle */}
                    <div
                      style={{
                        position: "absolute",
                        top: "-20px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "44px",
                        height: "44px",
                        borderRadius: "50%",
                        backgroundColor: isCurrent 
                          ? "var(--accent-primary)" 
                          : "var(--bg-card)",
                        border: `3px solid ${isCurrent ? "var(--accent-primary)" : "var(--border)"}`,
                        boxShadow: isCurrent 
                          ? "0 0 15px var(--accent-primary), 0 4px 10px rgba(0,0,0,0.1)" 
                          : "0 2px 5px rgba(0,0,0,0.05)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isCurrent ? "#FFFFFF" : "var(--text-muted)",
                        transition: "all 0.3s ease",
                        zIndex: 3,
                      }}
                    >
                      <MilestoneIcon size={18} />
                    </div>

                    {/* Card container */}
                    <div
                      className="glass-card"
                      style={{
                        padding: "44px 32px 32px",
                        border: isCurrent
                          ? `2.5px solid var(--accent-primary)`
                          : `1.5px solid var(--border)`,
                        boxShadow: isCurrent 
                          ? "0 20px 40px rgba(0, 100, 224, 0.15), var(--card-shadow)" 
                          : "var(--card-shadow)",
                        backgroundColor: isCurrent
                          ? "rgba(21, 28, 44, 0.6)"
                          : "var(--bg-card)",
                        borderRadius: "20px",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          color: isCurrent ? "var(--accent-primary)" : "var(--text-muted)",
                          fontWeight: "700",
                          fontSize: "12px",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          marginBottom: "12px",
                        }}
                      >
                        <Calendar size={14} />
                        <span>{m.title.split(" - ")[0]}</span>
                      </div>

                      <h3
                        style={{
                          fontSize: "22px",
                          fontWeight: "800",
                          color: "var(--text-primary)",
                          marginBottom: "14px",
                          letterSpacing: "-0.015em",
                        }}
                      >
                        {m.title.split(" - ")[1]}
                      </h3>

                      <p
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: "14px",
                          lineHeight: "1.6",
                          marginBottom: "24px",
                          flex: 1,
                        }}
                      >
                        {m.description}
                      </p>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {m.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              padding: "4px 10px",
                              borderRadius: "6px",
                              background: "var(--bg-secondary)",
                              border: "1px solid var(--border)",
                              color: "var(--text-secondary)",
                              fontSize: "11px",
                              fontWeight: "500",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mobile Timeline Layout */
          <div style={{ position: "relative", paddingLeft: "36px", maxWidth: "480px", margin: "0 auto" }}>
            {/* Base timeline line */}
            <div
              style={{
                position: "absolute",
                left: "17px",
                top: "16px",
                bottom: "16px",
                width: "3px",
                background: "var(--border)",
                borderRadius: "1.5px",
                zIndex: 1,
              }}
            />

            {/* Glowing active line */}
            <div
              style={{
                position: "absolute",
                left: "17px",
                top: "16px",
                height: `${progress}%`,
                width: "3px",
                background: "linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary))",
                boxShadow: "0 0 10px var(--accent-primary)",
                zIndex: 2,
                transition: "height 0.1s linear",
                borderRadius: "1.5px",
              }}
            />

            {/* Cards Stack */}
            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
              {milestones.map((m) => {
                const isCurrent = activeId === m.id;
                const MilestoneIcon = m.icon;

                return (
                  <div key={m.id} style={{ position: "relative" }}>
                    {/* Circle Node on Timeline */}
                    <div
                      onClick={() => handleMilestoneClick(m.id)}
                      style={{
                        position: "absolute",
                        left: "-30px",
                        top: "10px",
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        backgroundColor: isCurrent ? "var(--accent-primary)" : "var(--bg-card)",
                        border: `2px solid ${isCurrent ? "var(--accent-primary)" : "var(--border)"}`,
                        boxShadow: isCurrent ? "0 0 8px var(--accent-primary)" : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isCurrent ? "#FFFFFF" : "var(--text-muted)",
                        zIndex: 3,
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <MilestoneIcon size={12} />
                    </div>

                    {/* Card container */}
                    <div
                      className="glass-card"
                      onClick={() => handleMilestoneClick(m.id)}
                      style={{
                        padding: "24px 20px",
                        border: isCurrent
                          ? `2px solid var(--accent-primary)`
                          : `1px solid var(--border)`,
                        backgroundColor: isCurrent ? "rgba(21, 28, 44, 0.4)" : "var(--bg-card)",
                        boxShadow: isCurrent ? "var(--card-shadow), 0 5px 15px rgba(0, 100, 224, 0.05)" : "var(--card-shadow)",
                        borderRadius: "16px",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          color: isCurrent ? "var(--accent-primary)" : "var(--text-muted)",
                          fontWeight: "700",
                          fontSize: "11px",
                          textTransform: "uppercase",
                          marginBottom: "8px",
                        }}
                      >
                        <Calendar size={12} />
                        <span>{m.title.split(" - ")[0]}</span>
                      </div>

                      <h3
                        style={{
                          fontSize: "18px",
                          fontWeight: "800",
                          color: "var(--text-primary)",
                          marginBottom: "10px",
                        }}
                      >
                        {m.title.split(" - ")[1]}
                      </h3>

                      <p
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: "13.5px",
                          lineHeight: "1.55",
                          marginBottom: "16px",
                        }}
                      >
                        {m.description}
                      </p>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {m.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              padding: "3px 8px",
                              borderRadius: "4px",
                              background: "var(--bg-secondary)",
                              border: "1px solid var(--border)",
                              color: "var(--text-secondary)",
                              fontSize: "10px",
                              fontWeight: "500",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
