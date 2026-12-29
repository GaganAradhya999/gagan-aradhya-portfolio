import React from 'react'
import { motion } from 'framer-motion'

const PROJECTS = [
{
title: '📢 KPSC Smart Notifier',
desc: 'Automation that watches the KPSC notifications page every 5 minutes, downloads new recruitment PDFs, extracts details with a local LLM, deduplicates with SQLite, and alerts on email + WhatsApp so no deadline is missed.',
ss: '/portfolio.jpg',
tech: ['Python', 'Web Scraping', 'Ollama LLM', 'SQLite', 'WhatsApp API']
},
  {
    title: '💰 Built a UPI Scam Detector',
    desc: 'A rule-based + pattern-analysis system that evaluates UPI transaction metadata to identify suspicious patterns. Designed for fraud detection, first-level transaction screening, and FinTech safety automation.',
    ss: '/upi.png',
    tech: ['Python', 'Regex', 'Rule Engine', 'FinTech Analytics']
  },
  {
    title: '📈 Stock Market Portfolio Optimizer',
    desc: 'A Python-based tool that analyzes volatility, returns, and risk factors to suggest optimal portfolio allocations for retail investors. Includes data preprocessing, visual analytics, and allocation logic.',
    ss: '/portfolio.jpg',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Risk Analysis']
  },
  {
    title: '🌐 Portfolio Website (This Website)',
    desc: 'A modern personal portfolio built with React and Framer Motion. Includes animations, projects, skills, certifications, resume viewer, and a fully functional contact form with EmailJS integration.',
    ss: '/portfolio.jpg',
    tech: ['React', 'Framer Motion', 'CSS', 'EmailJS']
  }
]

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div
        className="card"
        style={{
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 16,
          padding: 30
        }}
      >
        <motion.h2
          className="text-4xl font-semibold text-cyan-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects
        </motion.h2>

        <p className="text-gray-400 mb-10">
          A collection of my core projects — combining FinTech, software engineering, and analytics.
        </p>

        <div
          className="projects-grid"
          style={{
            display: 'grid',
            gap: 24,
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))'
          }}
        >
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              style={{
                background:
                  'linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))',
                border: '1px solid rgba(0,255,255,0.1)',
                borderRadius: 16,
                padding: 16,
                overflow: 'hidden',
                boxShadow: '0 0 20px rgba(0,255,255,0.08)'
              }}
            >
              <motion.div
                className="ss"
                whileHover={{ scale: 1.05 }}
                style={{
                  borderRadius: 12,
                  overflow: 'hidden'
                }}
              >
                <img
                  src={p.ss}
                  alt={p.title}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: 12
                  }}
                />
              </motion.div>

              <div style={{ marginTop: 12 }}>
                <h3
                  style={{
                    fontSize: 18,
                    color: '#0ea5e9',
                    marginBottom: 6
                  }}
                >
                  {p.title}
                </h3>

                <p
                  style={{
                    fontSize: 14,
                    color: '#bbb',
                    marginBottom: 8,
                    lineHeight: 1.6
                  }}
                >
                  {p.desc}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 6
                  }}
                >
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(0,255,255,0.05)',
                        border: '1px solid rgba(0,255,255,0.1)',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontSize: 12,
                        color: '#aaf'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}