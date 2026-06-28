 import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Resume() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section className="container" style={{ padding: "60px 0" }}>
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "#0b0b0b",
          borderRadius: 16,
          padding: "40px 30px",
          color: "#e5e5e5",
          boxShadow: "0 0 25px rgba(0, 153, 255, 0.1)",
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: 28, color: "#00b4ff", marginBottom: 12 }}
        >
          📄 Resume
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ color: "#aaa", marginBottom: 25 }}
        >
          A quick glance at my journey — FinTech-focused software engineering and data work.
        </motion.p>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 20,
            background: "rgba(255,255,255,0.03)",
            padding: "24px 20px",
            borderRadius: 12,
          }}
        >
          <div>
            <h3 style={{ fontSize: 24, color: "#00b4ff", marginBottom: 4 }}>
              👨‍💻 GAGAN ARADHYA
            </h3>
            <p style={{ marginTop: 10, fontSize: 15, color: "#ccc" }}>
              3rd-Year — Computer Science & Business Systems (CSBS)
            </p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#aaa" }}>
              📍 Bengaluru, Karnataka, India
            </p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#aaa" }}>
              ✉️ gaganaradhya99@gmail.com • www.aradhya.com • linkedin.com/in/gaganaradhya9009
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            style={{
              background: "linear-gradient(135deg, #00b4ff22, #0b0b0b)",
              borderRadius: 12,
              padding: "14px 20px",
              border: "1px solid rgba(255,255,255,0.06)",
              maxWidth: "100%",
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: "#00b4ff" }}>Professional Summary:</strong>
            <p style={{ marginTop: 8, color: "#ccc" }}>
              3rd-year undergraduate (CSBS) with a FinTech focus. Hands-on experience building
              practical tools for fraud detection and financial analytics. Comfortable with
              backend development, Python-based data pipelines, and REST APIs. Seeking internships
              in software/fintech where I can contribute to impactful, data-driven systems.
            </p>
          </motion.div>
        </motion.div>

        {/* Image Resume Viewer (replace iframe) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          style={{
            marginTop: 30,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.06)",
            background: "#0b0b0b",
            padding: 12,
            display: "flex",
            justifyContent: "center",
          }}
        >
          {/* Click to open fullscreen preview */}
          <img
  src="/resume.png"
  alt="Gagan Aradhya Resume"
  onClick={() => setPreviewOpen(true)}
  style={{
    width: "100%",
    maxWidth: 450,    // 🔥 Half the previous size
    height: "auto",
    borderRadius: 8,
    cursor: "zoom-in",
    objectFit: "contain",
    boxShadow: "0 4px 14px rgba(0,0,0,0.5)",
  }}
/>

        </motion.div>

        {/* Download + Open buttons */}
        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          <motion.a
            href="/resume.png"
            download="Gagan-Aradhya-Resume.png"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-block",
              background: "#00b4ff",
              color: "#fff",
              padding: "10px 18px",
              borderRadius: 8,
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            ⬇️ Download Resume (PNG)
          </motion.a>

          <motion.button
            onClick={() => setPreviewOpen(true)}
            whileHover={{ scale: 1.03 }}
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#ccc",
              padding: "10px 16px",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            🔍 Open Fullscreen
          </motion.button>
        </div>
      </motion.div>

      {/* Fullscreen preview modal */}
      {previewOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: 20,
          }}
          onClick={() => setPreviewOpen(false)}
        >
          <motion.img
            src="/resume.png"
            alt="Resume full preview"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            style={{
              maxWidth: "95%",
              maxHeight: "95%",
              borderRadius: 8,
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </section>
  );
}
