"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, Globe, Video, User, FileText, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

const services = [
  {
    id: 1,
    icon: Smartphone,
    title: "Mobile Applications",
    subtitle: "iOS & Android Apps",
    description:
      "Native and cross-platform mobile apps engineered with high fidelity. From concepts to storefront deployment for schools, retail, and enterprises.",
    tags: ["React Native", "Swift", "Kotlin", "Flutter"],
    color: "#0064E0", // Meta Blue
  },
  {
    id: 2,
    icon: Globe,
    title: "Web Development",
    subtitle: "Full-Stack Platforms",
    description:
      "Blazing fast, SEO-optimized web products built using Next.js and robust cloud architectures. Designed to scale with your online conversions.",
    tags: ["Next.js", "React", "PostgreSQL", "Tailwind CSS"],
    color: "#4F46E5", // Sarvam Indigo
  },
  {
    id: 3,
    icon: Video,
    title: "Video Production",
    subtitle: "Cinematic Editing",
    description:
      "High-production video editing, color grading, and motion design. Crafting compelling stories for brands, digital products, and personal projects.",
    tags: ["Premiere Pro", "After Effects", "Colorist", "Motion"],
    color: "#1E293B", // Steel Gray
  },
  {
    id: 4,
    icon: User,
    title: "Digital Portfolios",
    subtitle: "Personal Branding",
    description:
      "Stunning custom portfolios made for professionals, students, and shop owners. Establish your digital identity with a premium personal web app.",
    tags: ["UI/UX", "Branding", "Responsive Design", "SEO"],
    color: "#0F766E", // Deep Teal
  },
  {
    id: 5,
    icon: FileText,
    title: "Project Reports",
    subtitle: "Academic & Corporate",
    description:
      "Expertly structured project reports, academic reviews, and corporate feasibility documents designed to professional publishing standards.",
    tags: ["Technical Writing", "LaTeX", "Data Visualization", "Formatting"],
    color: "#B45309", // Warm Amber
  },
];

export default function ServicesCarousel() {
  const [active, setActive] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;

    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % services.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered, active]);

  const nextCard = () => {
    setActive((prev) => (prev + 1) % services.length);
  };

  const prevCard = () => {
    setActive((prev) => (prev - 1 + services.length) % services.length);
  };

  const selectCard = (index) => {
    setActive(index);
  };

  return (
    <section
      id="services"
      style={{
        padding: "100px 0",
        overflow: "hidden",
        position: "relative",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label" style={{ display: "inline-flex" }}>
            ✦ Specialized Services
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
            Digital Transformation for{" "}
            <span className="solid-text-gradient">Every Scale</span>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "16px",
              maxWidth: "540px",
              margin: "16px auto 0",
              lineHeight: "1.6",
            }}
          >
            We convert offline assets into highly optimized online vehicles. From personal shops to educational institutes.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          style={{
            position: "relative",
            minHeight: "440px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "40px 0",
          }}
        >
          {/* Card list */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              width: "100%",
              height: "100%",
            }}
          >
            {services.map((svc, i) => {
              // Calculate relative offset for circular carousel
              let offset = i - active;
              // Wrap offset to be in range [-2, 2]
              if (offset > 2) offset -= services.length;
              if (offset < -2) offset += services.length;

              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 1; // Only show center and immediately adjacent cards for clean Apple Invite look

              const Icon = svc.icon;

              return (
                <motion.div
                  key={svc.id}
                  style={{
                    position: "absolute",
                    width: "380px",
                    maxWidth: "85vw",
                    zIndex: isCenter ? 10 : 5,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  animate={{
                    x: offset * 320,
                    scale: isCenter ? 1 : 0.85,
                    opacity: isVisible ? 1 : 0,
                    filter: isCenter ? "blur(0px)" : "blur(4px)",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 26,
                  }}
                >
                  <div
                    onClick={() => selectCard(i)}
                    style={{
                      background: "var(--bg-card)",
                      border: isCenter
                        ? `2px solid var(--accent-primary)`
                        : `1px solid var(--border)`,
                      borderRadius: "20px",
                      padding: "40px 32px",
                      boxShadow: isCenter ? "var(--card-shadow)" : "none",
                      cursor: isCenter ? "default" : "pointer",
                      transition: "background-color 0.3s, border-color 0.3s",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {/* Top Accent Strip */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "4px",
                        background: svc.color,
                        opacity: isCenter ? 1 : 0.4,
                      }}
                    />

                    {/* Icon Header */}
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "14px",
                        background: isCenter ? svc.color : "var(--bg-secondary)",
                        color: isCenter ? "white" : "var(--text-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "24px",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Icon size={26} />
                    </div>

                    <h3
                      style={{
                        fontSize: "22px",
                        fontWeight: "700",
                        color: "var(--text-primary)",
                        marginBottom: "6px",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {svc.title}
                    </h3>
                    
                    <p
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        textTransform: "uppercase",
                        color: isCenter ? "var(--accent-primary)" : "var(--text-muted)",
                        letterSpacing: "0.05em",
                        marginBottom: "16px",
                      }}
                    >
                      {svc.subtitle}
                    </p>

                    <p
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "14px",
                        lineHeight: "1.65",
                        marginBottom: "28px",
                        height: "80px",
                        overflow: "hidden",
                      }}
                    >
                      {svc.description}
                    </p>

                    {/* Tags */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {svc.tags.map((tag) => (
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

        {/* Carousel Navigation */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "16px",
            marginTop: "32px",
          }}
        >
          <button
            onClick={prevCard}
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent-primary)";
              e.currentTarget.style.color = "var(--accent-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text-primary)";
            }}
          >
            <ChevronLeft size={20} />
          </button>

          {/* Play/Pause Button */}
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: isAutoPlaying ? "var(--accent-light)" : "var(--bg-card)",
              border: `1px solid ${isAutoPlaying ? "var(--accent-primary)" : "var(--border)"}`,
              color: isAutoPlaying ? "var(--accent-primary)" : "var(--text-primary)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
              outline: "none",
            }}
            onMouseEnter={(e) => {
              if (!isAutoPlaying) {
                e.currentTarget.style.borderColor = "var(--accent-primary)";
                e.currentTarget.style.color = "var(--accent-primary)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isAutoPlaying) {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-primary)";
              }
            }}
          >
            {isAutoPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>

          {/* Dots Indicator */}
          <div style={{ display: "flex", gap: "8px" }}>
            {services.map((_, idx) => (
              <button
                key={idx}
                onClick={() => selectCard(idx)}
                style={{
                  width: idx === active ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: idx === active
                    ? "var(--accent-primary)"
                    : "var(--border)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
              />
            ))}
          </div>

          <button
            onClick={nextCard}
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent-primary)";
              e.currentTarget.style.color = "var(--accent-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text-primary)";
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
