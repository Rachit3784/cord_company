"use client";
import Navbar from "../components/Navbar";
import About from "../components/About";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <Navbar />
      <main style={{ flex: 1, paddingTop: "80px" }}>
        <About />
      </main>
      <Footer />
    </motion.div>
  );
}
