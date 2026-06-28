 import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import "./blog.css";

export default function Blog() {
  // Posts tailored to Gagan Aradhya (FinTech / Software / Projects)
  const defaultPosts = [
    {
      id: 1,
      title: "Built a UPI Scam Detector",
      text:
        "I built a UPI Scam Detector to analyze transaction metadata and identify suspicious patterns. FinTech solutions that automate first-level checks can reduce fraud significantly — but they must remain transparent and auditable for real-world compliance.",
    },
    {
      id: 2,
      title: "Stock Portfolio Optimizer for Retail Investors",
      text:
        "I designed a market data pipeline using Python to analyze volatility, calculate risk, and suggest allocation strategies. The goal is not prediction, but helping everyday investors make smarter, more disciplined decisions through structured analytics.",
    },
    {
      id: 3,
      title: "Why FinTech Needs Explainability",
      text:
        "In financial systems, accuracy isn't enough — models must explain their reasoning. Whether it's fraud detection or credit scoring, clarity and audit trails matter. I'm passionate about building systems that are accurate, ethical, and trustworthy.",
    },
  ];

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const savedVotes = JSON.parse(localStorage.getItem("ga_blog_votes") || "{}");
    const votedByUser = JSON.parse(localStorage.getItem("ga_blog_voted") || "{}");

    const withVotes = defaultPosts.map((p) => ({
      ...p,
      agree: savedVotes[p.id]?.agree || 0,
      disagree: savedVotes[p.id]?.disagree || 0,
      userVote: votedByUser[p.id] || null,
    }));

    setPosts(withVotes);
  }, []);

  function vote(id, type) {
    const votedByUser = JSON.parse(localStorage.getItem("ga_blog_voted") || "{}");

    if (votedByUser[id]) return; // prevent multiple votes

    const next = posts.map((p) =>
      p.id === id ? { ...p, [type]: p[type] + 1, userVote: type } : p
    );

    setPosts(next);

    const votes = Object.fromEntries(
      next.map((p) => [p.id, { agree: p.agree, disagree: p.disagree }])
    );

    localStorage.setItem("ga_blog_votes", JSON.stringify(votes));
    localStorage.setItem(
      "ga_blog_voted",
      JSON.stringify({ ...votedByUser, [id]: type })
    );
  }

  return (
    <motion.section
      className="blog-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        className="blog-title"
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        📝 Gagan's Notes
      </motion.h2>

      <p className="blog-sub">
        Thoughts on FinTech, engineering, and problem-solving — react if it resonates!
      </p>

      <div className="blog-grid">
        {posts.map((p, idx) => (
          <motion.div
            key={p.id}
            className="blog-post"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.12 }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 0 20px rgba(255,255,255,0.06)",
            }}
          >
            <h3 className="post-title">{p.title}</h3>
            <p className="post-text">{p.text}</p>

            <div className="vote-container">
              {/* Agree */}
              <motion.button
                onClick={() => vote(p.id, "agree")}
                disabled={!!p.userVote}
                whileTap={{ scale: 0.85 }}
                whileHover={{ scale: 1.12 }}
                className={`vote-btn-circle agree ${
                  p.userVote === "agree" ? "active" : ""
                }`}
              >
                <ThumbsUp size={18} />
                <motion.span
                  key={p.agree}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="vote-count"
                >
                  {p.agree}
                </motion.span>
              </motion.button>

              {/* Disagree */}
              <motion.button
                onClick={() => vote(p.id, "disagree")}
                disabled={!!p.userVote}
                whileTap={{ scale: 0.85 }}
                whileHover={{ scale: 1.12 }}
                className={`vote-btn-circle disagree ${
                  p.userVote === "disagree" ? "active" : ""
                }`}
              >
                <ThumbsDown size={18} />
                <motion.span
                  key={p.disagree}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="vote-count"
                >
                  {p.disagree}
                </motion.span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
