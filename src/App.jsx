import React, { useEffect, useState } from "react";
import "./App.css";

function Star({ filled, onClick }) {
  return (
    <span
      onClick={onClick}
      style={{ cursor: "pointer", color: filled ? "#ffb400" : "#ddd", fontSize: "1.6rem", margin: "0 4px" }}
      aria-hidden
    >
      ★
    </span>
  );
}

export default function App() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [entries, setEntries] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("feedbackEntries")) || [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("feedbackEntries", JSON.stringify(entries));
  }, [entries]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!rating) {
      setError("Please select a rating before submitting.");
      return;
    }
    const newEntry = { rating, comment: comment.trim() };
    setEntries((s) => [newEntry, ...s]);
    setRating(0);
    setComment("");
    setError("");
  }

  return (
    <div style={{ maxWidth: 720, margin: "2rem auto", padding: "1rem" }}>
      <div style={{ background: "#fff", padding: "1.5rem", borderRadius: 12, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" }}>
        <h1 style={{ margin: 0 }}>⭐ Feedback Form</h1>

        <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} filled={n <= rating} onClick={() => setRating(n)} />
            ))}
          </div>

          <div style={{ marginBottom: 12 }}>
            <textarea
              placeholder="Add a comment (optional)"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ddd", resize: "vertical" }}
            />
          </div>

          {error && <div style={{ color: "#b00020", marginBottom: 12 }}>{error}</div>}

          <div style={{ textAlign: "center" }}>
            <button type="submit" style={{ padding: "10px 18px", borderRadius: 8, background: "#1976d2", color: "#fff", border: "none", cursor: "pointer" }}>
              Submit
            </button>
          </div>
        </form>
      </div>

      <div style={{ marginTop: 24 }}>
        <h2>Submitted Feedback</h2>
        {entries.length === 0 ? (
          <p style={{ color: "#666" }}>No feedback submitted yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {entries.map((e, i) => (
              <li key={i} style={{ background: "#fff", padding: 12, borderRadius: 8, marginBottom: 10, boxShadow: "0 4px 10px rgba(0,0,0,0.04)" }}>
                <div style={{ marginBottom: 8 }}>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span key={idx} style={{ color: idx < e.rating ? "#ffb400" : "#ddd", marginRight: 4 }}>★</span>
                  ))}
                </div>
                <div style={{ color: "#333" }}>{e.comment || <span style={{ color: "#777" }}>No comment provided.</span>}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}