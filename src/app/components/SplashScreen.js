"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen({ onComplete }) {
  const [textIndex, setTextIndex] = useState(0);
  const welcomeTexts = [
    "Welcome to Cord",
    "We Build What Matters",
    "Empowering Schools, Shops & Enterprises",
    "Bringing Your Vision Online",
  ];

  useEffect(() => {
    if (textIndex < welcomeTexts.length - 1) {
      const timer = setTimeout(() => {
        setTextIndex((prev) => prev + 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        onComplete();
      }, 1200);
      return () => clearTimeout(finishTimer);
    }
  }, [textIndex, onComplete, welcomeTexts.length]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#080B11", // Default dark mode background for splash screen to make it feel cinematic
        color: "#FFFFFF",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div style={{ position: "relative", textAlign: "center" }}>
        {/* Animated Brand Symbol */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "24px",
            background: "linear-gradient(135deg, #0064E0, #4F46E5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "36px",
            fontWeight: "800",
            color: "white",
            margin: "0 auto 32px",
            boxShadow: "0 20px 40px rgba(0, 100, 224, 0.3)",
          }}
        >
          C
        </motion.div>

        {/* Text transitions */}
        <div style={{ height: "40px", overflow: "hidden" }}>
          <AnimatePresence mode="wait">
            <motion.p
              key={textIndex}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{
                fontSize: "18px",
                fontWeight: "500",
                color: "#E2E8F0",
                letterSpacing: "-0.01em",
              }}
            >
              {welcomeTexts[textIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Dynamic Progress indicator */}
        <div
          style={{
            width: "160px",
            height: "2px",
            background: "rgba(255, 255, 255, 0.1)",
            borderRadius: "2px",
            margin: "24px auto 0",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.2,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              width: "80px",
              height: "100%",
              background: "linear-gradient(90deg, transparent, #0064E0, transparent)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
