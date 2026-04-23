import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function App() {
  const [health, setHealth] = useState(null);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((r) => r.json())
      .then((d) => setHealth(d))
      .catch(() => setHealth({ status: "error", message: "Cannot reach backend" }))
      .finally(() => setLoading(false));

    fetch(`${API_URL}/users`)
      .then((r) => r.json())
      .then((d) => setUsers(d))
      .catch(() => {});
  }, []);

  const handleSubmit = async () => {
    const res = await fetch(`${API_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setResponse(data);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>🚀 Demo App</h1>
          <p style={styles.subtitle}>Full Stack · Node.js + React · Deployed via PM2 + Nginx</p>
        </div>

        {/* Health Check */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Backend Health Check</h2>
          {loading ? (
            <p style={styles.muted}>Checking...</p>
          ) : (
            <div style={{ ...styles.badge, background: health?.status === "ok" ? "#22c55e22" : "#ef444422", border: `1px solid ${health?.status === "ok" ? "#22c55e" : "#ef4444"}` }}>
              <span style={{ color: health?.status === "ok" ? "#22c55e" : "#ef4444", fontWeight: 700 }}>
                {health?.status === "ok" ? "✅ Online" : "❌ Offline"}
              </span>
              <span style={styles.muted}> — {health?.message}</span>
            </div>
          )}
          <p style={styles.muted}>API URL: <code style={styles.code}>{API_URL}</code></p>
        </div>

        {/* Users */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Users from API <span style={styles.muted}>(GET /api/users)</span></h2>
          <div style={styles.userGrid}>
            {users.map((u) => (
              <div key={u.id} style={styles.userCard}>
                <div style={styles.avatar}>{u.name[0]}</div>
                <div>
                  <div style={{ fontWeight: 600 }}>{u.name}</div>
                  <div style={styles.muted}>{u.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Contact Form <span style={styles.muted}>(POST /api/contact)</span></h2>
          <div style={styles.formGroup}>
            <input style={styles.input} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input style={styles.input} placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <textarea style={{ ...styles.input, height: 80, resize: "vertical" }} placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button style={styles.button} onClick={handleSubmit}>Send Message</button>
          </div>
          {response && (
            <div style={{ ...styles.badge, background: "#22c55e22", border: "1px solid #22c55e", marginTop: 12 }}>
              <span style={{ color: "#22c55e" }}>{response.message || response.error}</span>
            </div>
          )}
        </div>

        <p style={{ ...styles.muted, textAlign: "center", marginTop: 24 }}>
          Environment: <code style={styles.code}>{import.meta.env.MODE}</code>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0f172a", padding: "40px 16px", fontFamily: "'Segoe UI', sans-serif", color: "#e2e8f0" },
  container: { maxWidth: 680, margin: "0 auto" },
  header: { textAlign: "center", marginBottom: 32 },
  title: { fontSize: 36, fontWeight: 800, margin: 0, background: "linear-gradient(135deg, #60a5fa, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  subtitle: { color: "#94a3b8", marginTop: 8 },
  card: { background: "#1e293b", borderRadius: 16, padding: 24, marginBottom: 20, border: "1px solid #334155" },
  cardTitle: { margin: "0 0 16px", fontSize: 18, fontWeight: 700 },
  badge: { padding: "10px 14px", borderRadius: 8, marginBottom: 8 },
  muted: { color: "#94a3b8", fontSize: 14 },
  code: { background: "#0f172a", padding: "2px 6px", borderRadius: 4, fontSize: 13, color: "#60a5fa" },
  userGrid: { display: "flex", flexDirection: "column", gap: 10 },
  userCard: { display: "flex", alignItems: "center", gap: 12, background: "#0f172a", padding: "10px 14px", borderRadius: 10 },
  avatar: { width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg, #60a5fa, #a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16 },
  formGroup: { display: "flex", flexDirection: "column", gap: 10 },
  input: { background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, outline: "none" },
  button: { background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", border: "none", borderRadius: 8, padding: "12px", color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer" },
};
