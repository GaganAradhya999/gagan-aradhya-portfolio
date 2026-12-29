 import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaSchool, FaGraduationCap } from "react-icons/fa";

/**
 * AboutMe — customized for Gagan Aradhya (Fintech + Software Engineering)
 * Pulled core contact / resume facts from your uploaded resume.
 *
 * If you want any text tweaked (shorter, more formal, more casual), tell me
 * and I'll update the copy instantly.
 */

const AboutMe = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #0d0d0d, #000)",
        color: "white",
        padding: "3rem 1rem",
      }}
    >
      {/* --- About Me + Education Section --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        style={{
          width: "100%",
          maxWidth: "1100px",
          textAlign: "left",
          marginTop: "1rem",
          lineHeight: 1.8,
          background: "rgba(255,255,255,0.04)",
          padding: "3rem 3.5rem",
          borderRadius: "18px",
          boxShadow: "0 0 25px rgba(0,255,200,0.08)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* --- Header --- */}
        <h2
          style={{
            fontSize: "1.9rem",
            marginBottom: "1.2rem",
            background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          About Me
        </h2>

        {/* --- Description --- */}
        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.95)",
            marginBottom: "1rem",
          }}
        >
          Hi, I’m <strong>Gagan Aradhya</strong> — a <strong>Software Engineer</strong> and{" "}
          <strong>Fintech enthusiast</strong> who loves building reliable, data-driven systems for
          finance and payments. I enjoy combining clean engineering, strong fundamentals, and data-driven
          insights to solve real-world fintech problems such as fraud detection, automation and analytics.
        </p>

        <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.85)" }}>
          I’m a <strong>final-year</strong> undergraduate (Computer Science / CSBS) with hands-on experience
          on Python-based analytics and backend tooling. My core languages and tools include:
          <strong> Python, C, C++, SQL, REST APIs</strong>. I enjoy designing systems that are robust,
          testable and easy to maintain.
        </p>

        <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.82)" }}>
          Outside of code, I care about UX, clear data visualisation and building developer-friendly
          tools. I’m actively looking for internships in software / fintech where I can contribute,
          learn and grow.
        </p>

        {/* quick highlights (small badges) */}
        <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[
            "Fintech",
            "Backend Basics",
            "Python",
            "C / C++",
            "Data Analysis",
            "REST APIs",
            "Frontend",
          ].map((t) => (
            <span
              key={t}
              style={{
                padding: "6px 12px",
                borderRadius: 18,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.03)",
                color: "#dfefff",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* --- Education Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{ marginTop: "3rem" }}
        >
          <h3
            style={{
              fontSize: "1.6rem",
              marginBottom: "1.5rem",
              background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Education
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
            }}
          >
            {/* --- College / University --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "14px",
                padding: "1.5rem 2rem",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
              }}
            >
              <FaUniversity size={40} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: "var(--accent)",
                    marginBottom: "0.4rem",
                    fontSize: "1.25rem",
                  }}
                >
                  Final Year — Computer Science / CSBS
                </h4>

                {/* NOTE: If your resume has a specific college name, replace the line below */}
                <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "0.25rem" }}>
                  <strong>BMS Institute of Technology & Management</strong> — Bengaluru, Karnataka
                </p>

                <p style={{ color: "rgba(255,255,255,0.7)" }}>
                  Program: Computer Science & Business Systems (CSBS) • Expected Graduation:2027 
                </p>

                <p style={{ color: "rgba(255,255,255,0.7)" }}>Relevant: Python, C, C++, Data Structures</p>
              </div>
            </motion.div>

            {/* --- Higher Secondary (12th) --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "14px",
                padding: "1.5rem 2rem",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
              }}
            >
              <FaGraduationCap size={38} color="var(--accent)" />
              <div>
                <h4 style={{ color: "var(--accent)", marginBottom: "0.4rem", fontSize: "1.25rem" }}>
                  Higher Secondary (12th)
                </h4>

                {/* If your resume lists a different 12th school, replace the name below */}
                <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "0.2rem" }}>
                  <strong> Sri Vidya Mandir Pre University </strong> — Bengaluru, Karnataka
                </p>

                <p style={{ color: "rgba(255,255,255,0.7)" }}>Karnataka Board • Percentage: 90.83%</p>

                <p style={{ color: "rgba(255,255,255,0.7)" }}>Completed: 2023</p>
              </div>
            </motion.div>

            {/* --- School (10th) --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "14px",
                padding: "1.5rem 2rem",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
              }}
            >
              <FaSchool size={36} color="var(--accent)" />
              <div>
                <h4 style={{ color: "var(--accent)", marginBottom: "0.4rem", fontSize: "1.25rem" }}>
                  Secondary (10th)
                </h4>

                <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "0.2rem" }}>
                  <strong> Max Muller Public School</strong> —Bengaluru, Karnataka
                </p>

                <p style={{ color: "rgba(255,255,255,0.7)" }}>Karnataka Board • Percentage: 96.80%</p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>Completed: 2021</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;
