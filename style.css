:root {
  --bg: #070b14;
  --surface: rgba(19, 27, 46, 0.72);
  --surface-hover: rgba(28, 39, 66, 0.88);
  --border: rgba(148, 163, 184, 0.16);
  --text: #f1f5f9;
  --muted: #94a3b8;
  --accent: #38bdf8;
  --accent-2: #818cf8;
  --green: #22c55e;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.65;
  overflow-x: hidden;
  position: relative;
}

/* Ambient Background Glows */
.bg-glow {
  position: fixed;
  border-radius: 50%;
  filter: blur(120px);
  z-index: -1;
  opacity: 0.25;
  pointer-events: none;
}

.glow-1 {
  width: 450px;
  height: 450px;
  background: var(--accent);
  top: -120px;
  left: -100px;
}

.glow-2 {
  width: 400px;
  height: 400px;
  background: var(--accent-2);
  bottom: 10%;
  right: -120px;
}

/* Navbar */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.1rem 8%;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(7, 11, 20, 0.78);
  backdrop-filter: blur(14px);
}

.logo {
  font-size: 1.45rem;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.logo span {
  color: var(--accent);
}

nav a {
  color: var(--muted);
  text-decoration: none;
  margin-left: 1.5rem;
  font-size: 0.92rem;
  font-weight: 500;
  transition: color 0.2s;
}

nav a:hover,
nav a.active {
  color: var(--accent);
}

.menu-btn {
  display: none;
  background: none;
  border: none;
  color: var(--text);
  font-size: 1.5rem;
  cursor: pointer;
}

/* Hero Section */
.hero {
  text-align: center;
  padding: 5.5rem 8% 3.5rem;
  max-width: 960px;
  margin: 0 auto;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: var(--accent);
  font-size: 0.82rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
}

.pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 10px var(--green);
  animation: pulse 1.8s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.4); opacity: 0.6; }
}

.hero h1 {
  font-size: clamp(2.2rem, 5.2vw, 3.8rem);
  font-weight: 800;
  letter-spacing: -1px;
  line-height: 1.15;
  margin-bottom: 0.8rem;
}

.gradient-text {
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.typing-line {
  font-size: 1.25rem;
  font-weight: 600;
  color: #cbd5e1;
  margin-bottom: 1.2rem;
  min-height: 2rem;
}

.cursor {
  color: var(--accent);
  animation: blink 0.8s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.subtitle {
  color: var(--muted);
  font-size: 1.05rem;
  max-width: 720px;
  margin: 0 auto 2rem;
}

.cta-group {
  display: flex;
  gap: 0.9rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 0.78rem 1.55rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn.primary {
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  color: #070b14;
  box-shadow: 0 8px 24px rgba(56, 189, 248, 0.25);
}

.btn.secondary {
  border: 1px solid var(--border);
  color: var(--text);
  background: var(--surface);
}

.btn.secondary:hover {
  border-color: var(--accent);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-top: 3rem;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 1.25rem;
  backdrop-filter: blur(10px);
}

.stat-card h3 {
  font-size: 1.8rem;
  color: var(--accent);
  margin-bottom: 0.2rem;
}

.stat-card p {
  font-size: 0.85rem;
  color: var(--muted);
}

.deploy-time {
  margin-top: 1.5rem;
  font-size: 0.8rem;
  color: var(--muted);
}

/* Sections */
.section {
  padding: 4.5rem 8%;
  max-width: 1180px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.section-header h2 {
  font-size: 2rem;
  margin-bottom: 0.4rem;
}

.section-header p {
  color: var(--muted);
  font-size: 0.98rem;
}

/* Skills Filter */
.filter-tabs {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.8rem;
}

.tab {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
  padding: 0.5rem 1.1rem;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.tab:hover,
.tab.active {
  background: rgba(56, 189, 248, 0.14);
  border-color: var(--accent);
  color: var(--accent);
}

.skills-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

.skill-pill {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 0.58rem 1.15rem;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text);
  transition: transform 0.2s, border-color 0.2s;
}

.skill-pill:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
}

.skill-pill.hide {
  display: none;
}

/* Glass Cards */
.glass-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1.65rem;
  backdrop-filter: blur(10px);
  transition: transform 0.25s, border-color 0.25s, background 0.25s;
}

.glass-card:hover {
  transform: translateY(-5px);
  border-color: rgba(56, 189, 248, 0.5);
  background: var(--surface-hover);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1.5rem;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.badge-tag {
  display: inline-block;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--accent);
  background: rgba(56, 189, 248, 0.12);
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.card-icon {
  font-size: 1.35rem;
}

.project-card h3 {
  font-size: 1.25rem;
  margin-bottom: 0.65rem;
}

.project-card p {
  color: var(--muted);
  font-size: 0.94rem;
  margin-bottom: 1.2rem;
}

.tech-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-row span {
  font-size: 0.78rem;
  padding: 0.22rem 0.6rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.05);
  color: #cbd5e1;
  border: 1px solid var(--border);
}

/* Certifications */
.certs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.2rem;
}

.cert-issuer {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.45rem;
}

.cert-card h3 {
  font-size: 1.05rem;
  font-weight: 600;
}

/* Timeline */
.timeline {
  max-width: 780px;
  margin: 0 auto;
  border-left: 2px solid var(--border);
  padding-left: 1.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.timeline-item {
  position: relative;
}

.timeline-dot {
  position: absolute;
  left: -2.38rem;
  top: 1.5rem;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
}

.timeline-content h3 {
  margin: 0.5rem 0 0.25rem;
  font-size: 1.18rem;
}

.muted {
  color: var(--muted);
  font-size: 0.88rem;
  margin-bottom: 0.6rem;
}

/* Contact */
.contact-box {
  text-align: center;
  padding: 3rem 2rem;
  max-width: 760px;
  margin: 0 auto;
}

.contact-box h2 {
  font-size: 1.9rem;
  margin-bottom: 0.6rem;
}

.contact-box p {
  color: var(--muted);
  margin-bottom: 1.8rem;
}

footer {
  text-align: center;
  padding: 2rem 8%;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.85rem;
}

/* Responsive Mobile Menu */
@media (max-width: 768px) {
  .menu-btn {
    display: block;
  }

  nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background: rgba(7, 11, 20, 0.96);
    padding: 1rem 8%;
    border-bottom: 1px solid var(--border);
  }

  nav.open {
    display: flex;
  }

  nav a {
    margin: 0.6rem 0;
  }
}
