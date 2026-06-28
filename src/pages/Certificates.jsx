import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ✅ Only YOUR 4 certifications
const CERTS = {
  tech: [
    {
      title: "Software Engineering Job Simulation",
      org: "JP Morgan Chase & Co",
      date: "2024",
      img: "/certs/jpm-software-engineering.png",
      link: "/certs/jpm-software-engineering.png",
    },
    {
      title: "Risk Management Job Simulation",
      org: "Goldman Sachs",
      date: "2024",
      img: "/certs/goldman-risk.png",
      link: "/certs/goldman-risk.png",
    },
    {
      title: "Cyber Security Job Simulation",
      org: "Deloitte",
      date: "2024",
      img: "/certs/deloitte-cyber.png",
      link: "/certs/deloitte-cyber.png",
    },
    {
      title: "Data Analytics Virtual Experience",
      org: "Deloitte",
      date: "2024",
      img: "/certs/deloitte-data-analytics.png",
      link: "/certs/deloitte-data-analytics.png",
    },
  ],

  // Other tab empty for now → will hide gracefully
  other: [],
};

export default function Certificates() {
  const [tab, setTab] = useState("tech");
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section className="container" style={{ padding: "40px 0" }}>
      <div
        className="card"
        style={{ background: "#111", borderRadius: 12, padding: 24 }}
      >
        <h2 style={{ fontSize: "1.8rem", color: "#fff", marginBottom: 4 }}>
          Certificates 🏅
        </h2>

        <p className="lead" style={{ color: "#aaa" }}>
          Explore my certifications.
        </p>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <button
            onClick={() => setTab("tech")}
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              background: "#007bff",
              color: "#fff",
              fontWeight: 500,
            }}
          >
            Tech
          </button>

          <button
            onClick={() => setTab("other")}
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              border: "none",
              cursor: "not-allowed",
              background: "#333",
              color: "#777",
            }}
          >
            Others (Empty)
          </button>
        </div>

        {/* Certificates Grid */}
        <div
          className="certs-grid"
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          {CERTS[tab].map((c, idx) => (
            <motion.div
              key={c.title}
              className="cert card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 15px rgba(0,123,255,0.4)",
              }}
              style={{
                background: "#1a1a1a",
                borderRadius: 12,
                padding: 16,
                color: "#fff",
              }}
            >
              <img
                src={c.img}
                alt={c.title}
                style={{
                  width: "100%",
                  height: 160,
                  borderRadius: 10,
                  objectFit: "cover",
                  marginBottom: 12,
                }}
              />

              <strong style={{ fontSize: 16 }}>{c.title}</strong>

              <div
                className="muted"
                style={{ fontSize: 13, color: "#bbb", marginTop: 4 }}
              >
                {c.org} • {c.date}
              </div>

              <button
                onClick={() => setSelectedCert(c)}
                style={{
                  marginTop: 12,
                  background: "#007bff",
                  border: "none",
                  color: "#fff",
                  padding: "6px 14px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                View
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.8)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
            }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.img
              src={selectedCert.img}
              alt={selectedCert.title}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              style={{
                maxWidth: "90%",
                maxHeight: "85%",
                borderRadius: 10,
                boxShadow: "0 0 20px rgba(255,255,255,0.2)",
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
