"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageSquare, Globe, GraduationCap, ShoppingBag, Building2, User, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // null | 'sending' | 'sent'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Direct Email",
      value: "hello@cord.dev",
      sub: "Average response within 12 hours",
    },
    {
      icon: MessageSquare,
      label: "Support Chat",
      value: "Workspace Channels",
      sub: "24/7 coverage for active partners",
    },
    {
      icon: Globe,
      label: "Operation Hub",
      value: "Distributed Worldwide",
      sub: "Coordinating remote projects globally",
    },
  ];

  const clientele = [
    { icon: GraduationCap, text: "Schools & Colleges" },
    { icon: ShoppingBag, text: "Shop Owners & Retailers" },
    { icon: Building2, text: "Companies & Startups" },
    { icon: User, text: "Individuals & Creators" },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: "100px 0",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="section-divider" style={{ maxWidth: "800px", marginBottom: "80px" }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label" style={{ display: "inline-flex" }}>
            ✦ Collaboration Portal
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
            Start Your Online{" "}
            <span className="solid-text-gradient">Conversion</span>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "16px",
              maxWidth: "500px",
              margin: "16px auto 0",
              lineHeight: "1.6",
            }}
          >
            Tell us about your organization, shop, or personal project goals and let us build it.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.5fr",
            gap: "40px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left Panel */}
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
              {contactInfo.map((info, idx) => {
                const InfoIcon = info.icon;
                return (
                  <div
                    key={idx}
                    className="glass-card"
                    style={{
                      padding: "20px 24px",
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                    }}
                  >
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "12px",
                        background: "var(--accent-light)",
                        color: "var(--accent-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <InfoIcon size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "2px" }}>
                        {info.label}
                      </div>
                      <div style={{ fontSize: "15px", color: "var(--text-primary)", fontWeight: "700" }}>
                        {info.value}
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                        {info.sub}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* We build for panel */}
            <div
              className="glass-card"
              style={{
                padding: "28px",
              }}
            >
              <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "16px" }}>
                Target Systems We Support
              </div>
              {clientele.map((client, idx) => {
                const ClientIcon = client.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 0",
                      borderBottom: idx === clientele.length - 1 ? "none" : "1px solid var(--border)",
                      color: "var(--text-secondary)",
                      fontSize: "14px",
                    }}
                  >
                    <ClientIcon size={16} style={{ color: "var(--accent-primary)" }} />
                    <span>{client.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="glass-card"
            style={{
              padding: "48px 40px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Success Animation state */}
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "380px",
                    textAlign: "center",
                    gap: "24px",
                  }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                  >
                    <CheckCircle size={64} style={{ color: "#059669" }} />
                  </motion.div>
                  <div>
                    <h3 style={{ color: "var(--text-primary)", fontSize: "22px", fontWeight: "800", marginBottom: "8px" }}>
                      Message Transmitted
                    </h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: "1.6", maxWidth: "340px" }}>
                      Your project inquiry has been queued. A Cord systems designer will contact you shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus(null)}
                    className="btn-secondary"
                  >
                    Submit New Brief
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contactForm"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3
                    style={{
                      fontSize: "22px",
                      fontWeight: "800",
                      color: "var(--text-primary)",
                      marginBottom: "6px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Submit Project Brief
                  </h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "32px" }}>
                    Complete the details below to receive a custom scoping call.
                  </p>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "16px",
                      marginBottom: "16px",
                    }}
                    className="form-row"
                  >
                    <div>
                      <label
                        htmlFor="name"
                        style={{
                          display: "block",
                          fontSize: "11px",
                          fontWeight: "700",
                          color: "var(--text-secondary)",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          marginBottom: "8px",
                        }}
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        className="form-input"
                        type="text"
                        name="name"
                        placeholder="John Smith"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        style={{
                          display: "block",
                          fontSize: "11px",
                          fontWeight: "700",
                          color: "var(--text-secondary)",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          marginBottom: "8px",
                        }}
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        className="form-input"
                        type="email"
                        name="email"
                        placeholder="john@company.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: "16px" }}>
                    <label
                      htmlFor="subject"
                      style={{
                        display: "block",
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "var(--text-secondary)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        marginBottom: "8px",
                      }}
                    >
                      Project Goal
                    </label>
                    <input
                      id="subject"
                      className="form-input"
                      type="text"
                      name="subject"
                      placeholder="e.g. Build custom booking app for college portal"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div style={{ marginBottom: "28px" }}>
                    <label
                      htmlFor="message"
                      style={{
                        display: "block",
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "var(--text-secondary)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        marginBottom: "8px",
                      }}
                    >
                      Scoping Details
                    </label>
                    <textarea
                      id="message"
                      className="form-input"
                      name="message"
                      placeholder="Specify your features, user count, integrations required, and targets..."
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      required
                      style={{ resize: "none", minHeight: "100px" }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={status === "sending"}
                    style={{
                      width: "100%",
                      opacity: status === "sending" ? 0.75 : 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                    }}
                  >
                    <span>{status === "sending" ? "Transmitting..." : "Send Inquiry"}</span>
                    <Send size={15} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
