"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ============ PARTICLE FIELD ============
const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2,
        opacity: Math.random() * 0.6 + 0.1,
      });
    }
    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${p.opacity})`;
        ctx.fill();
      });
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

// ============ GLITCH TEXT ============
const GlitchText = ({ text, className = "" }: { text: string; className?: string }) => {
  const [glitch, setGlitch] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <span className={`relative inline-block ${className}`}>
      <span className={glitch ? "opacity-0" : "opacity-100"}>{text}</span>
      {glitch && (
        <>
          <span className="absolute inset-0 text-cyan-400 translate-x-1 -translate-y-0.5 opacity-80">{text}</span>
          <span className="absolute inset-0 text-red-500 -translate-x-1 translate-y-0.5 opacity-80">{text}</span>
        </>
      )}
    </span>
  );
};

// ============ TYPING EFFECT ============
const TypingText = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[index];
    if (!deleting && displayed.length < word.length) {
      const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
      return () => clearTimeout(t);
    } else if (!deleting && displayed.length === word.length) {
      const t = setTimeout(() => setDeleting(true), 1500);
      return () => clearTimeout(t);
    } else if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      return () => clearTimeout(t);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }
  }, [displayed, deleting, index, words]);
  return (
    <span className="text-purple-400">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
};

// ============ THREAT FEED ============
const threats = [
  { id: 1, type: "CRITICAL", msg: "SQL Injection attempt from 192.168.1.45", time: "00:01", color: "red" },
  { id: 2, type: "HIGH", msg: "Brute force detected on SSH port 22", time: "00:03", color: "orange" },
  { id: 3, type: "MEDIUM", msg: "Port scan detected from 10.0.0.12", time: "00:07", color: "yellow" },
  { id: 4, type: "INFO", msg: "New VPN connection established", time: "00:09", color: "blue" },
  { id: 5, type: "CRITICAL", msg: "Ransomware signature match on endpoint", time: "00:12", color: "red" },
  { id: 6, type: "HIGH", msg: "DDoS attack detected — 50k req/sec", time: "00:15", color: "orange" },
  { id: 7, type: "MEDIUM", msg: "Unusual outbound traffic to TOR exit node", time: "00:18", color: "yellow" },
  { id: 8, type: "INFO", msg: "Firewall rule updated by admin", time: "00:21", color: "green" },
];

// ============ SKILLS DATA ============
const skills = [
  { name: "Network Architecture", level: 96 },
  { name: "Penetration Testing", level: 91 },
  { name: "SIEM & SOC Ops", level: 94 },
  { name: "Zero Trust Design", level: 89 },
  { name: "AI/ML Threat Intel", level: 85 },
  { name: "Cloud Security (AWS/Azure)", level: 88 },
  { name: "Incident Response", level: 93 },
  { name: "Malware Analysis", level: 82 },
];

// ============ PROJECTS DATA ============
const projects = [
  {
    title: "Enterprise SIEM Platform",
    desc: "Built a Wazuh-based SIEM system processing 2M+ events/day with AI-powered anomaly detection and automated playbooks.",
    tags: ["Wazuh", "ELK Stack", "Python", "ML"],
    status: "LIVE",
    color: "purple",
  },
  {
    title: "Zero Trust Network",
    desc: "Designed and deployed a Zero Trust Architecture for a 5000-user enterprise, reducing breach surface by 78%.",
    tags: ["ZTA", "BeyondCorp", "Cisco ISE", "ZTNA"],
    status: "DEPLOYED",
    color: "cyan",
  },
  {
    title: "AI Threat Intelligence",
    desc: "ML pipeline for real-time threat correlation across 50+ threat feeds using NLP and behavioral analysis.",
    tags: ["Python", "TensorFlow", "MITRE ATT&CK", "STIX"],
    status: "ACTIVE",
    color: "green",
  },
  {
    title: "Red Team Automation",
    desc: "Custom C2 framework and automated red team toolkit for adversarial simulation across hybrid environments.",
    tags: ["C2", "Cobalt Strike", "Python", "Metasploit"],
    status: "CLASSIFIED",
    color: "red",
  },
];

// ============ CERTS ============
const certs = ["CISSP", "CCIE Security", "CEH", "OSCP", "AWS Security", "GPEN"];

// ============ NAV ============
const navLinks = ["Home", "About", "Skills", "Projects", "SOC", "Contact"];

// ============ MAIN COMPONENT ============
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [threatIndex, setThreatIndex] = useState(0);
  const [liveFeed, setLiveFeed] = useState(threats.slice(0, 4));
  const [statsCount, setStatsCount] = useState({ incidents: 0, uptime: 0, threats: 0, cves: 0 });

  // Rotating threat feed
  useEffect(() => {
    const interval = setInterval(() => {
      setThreatIndex((i) => {
        const next = (i + 1) % threats.length;
        setLiveFeed((prev) => [threats[next], ...prev.slice(0, 3)]);
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Animated counters
  useEffect(() => {
    const targets = { incidents: 1247, uptime: 99, threats: 58000, cves: 312 };
    const duration = 2000;
    const steps = 60;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setStatsCount({
        incidents: Math.floor(targets.incidents * progress),
        uptime: Math.floor(targets.uptime * progress),
        threats: Math.floor(targets.threats * progress),
        cves: Math.floor(targets.cves * progress),
      });
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, []);

  const colorMap: Record<string, string> = {
    red: "text-red-400 border-red-500/30 bg-red-500/10",
    orange: "text-orange-400 border-orange-500/30 bg-orange-500/10",
    yellow: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10",
    blue: "text-blue-400 border-blue-500/30 bg-blue-500/10",
    green: "text-green-400 border-green-500/30 bg-green-500/10",
    purple: "text-purple-400 border-purple-500/30 bg-purple-500/10",
    cyan: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
  };

  return (
    <div className="min-h-screen bg-[#020008] text-white font-mono overflow-x-hidden">
      <ParticleField />

      {/* ===== NAV ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-purple-900/40 bg-black/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold"
          >
            <span className="text-purple-400">&gt;</span>
            <GlitchText text="ARITRA.SYS" className="text-white ml-1" />
          </motion.div>
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => {
                  setActiveSection(link);
                  document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`text-sm tracking-widest transition-all duration-300 ${
                  activeSection === link ? "text-purple-400" : "text-gray-400 hover:text-purple-300"
                }`}
              >
                {link.toUpperCase()}
              </button>
            ))}
          </div>
          {/* Mobile Menu */}
          <button
            className="md:hidden text-purple-400 text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-black/95 border-t border-purple-900/40 px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => {
                  setActiveSection(link);
                  setMenuOpen(false);
                  document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left text-sm tracking-widest text-gray-300 hover:text-purple-400"
              >
                {link.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ===== HERO ===== */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/40 bg-purple-500/10 text-purple-300 text-xs tracking-widest mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            AVAILABLE FOR SENIOR ROLES
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-9xl font-black mb-4 tracking-tighter leading-none"
          >
            <GlitchText text="ARITRA" className="text-white" />
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-400 to-cyan-400">
              HALDER
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-xl md:text-3xl text-gray-300 mb-6 font-light"
          >
            <TypingText
              words={[
                "Senior Network Architect",
                "Cybersecurity Engineer",
                "Red Team Specialist",
                "Zero Trust Designer",
                "AI Security Researcher",
              ]}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed"
          >
            Architecting impenetrable networks and hunting adversaries across enterprise environments.
            12+ years securing critical infrastructure for Fortune 500 companies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold tracking-widest text-sm rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40 hover:scale-105"
            >
              VIEW PROJECTS →
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 border border-purple-500/50 text-purple-300 hover:bg-purple-500/10 font-bold tracking-widest text-sm rounded-lg transition-all duration-300 hover:scale-105"
            >
              CONTACT ME
            </button>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: "Incidents Handled", value: statsCount.incidents.toLocaleString(), suffix: "+" },
              { label: "System Uptime", value: statsCount.uptime, suffix: ".9%" },
              { label: "Threats Blocked", value: `${(statsCount.threats / 1000).toFixed(0)}K`, suffix: "+" },
              { label: "CVEs Patched", value: statsCount.cves, suffix: "+" },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-xl border border-purple-900/40 bg-purple-950/20 text-center">
                <div className="text-3xl font-black text-purple-400">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-xs text-gray-500 mt-1 tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-purple-400 text-sm tracking-widest mb-3">// ABOUT ME</p>
            <h2 className="text-5xl md:text-7xl font-black text-white">WHO AM I?</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - Avatar */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="w-72 h-72 mx-auto rounded-2xl bg-gradient-to-br from-purple-900 to-black border border-purple-500/30 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-transparent" />
                <span className="text-8xl">🛡️</span>
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <div className="text-purple-300 text-sm font-bold">ARITRA HALDER</div>
                  <div className="text-gray-500 text-xs">Senior Security Architect</div>
                </div>
              </div>
              {/* Cert Badges */}
              <div className="flex flex-wrap gap-2 justify-center mt-6">
                {certs.map((cert) => (
                  <span
                    key={cert}
                    className="px-3 py-1 text-xs font-bold rounded-full border border-purple-500/40 bg-purple-500/10 text-purple-300 tracking-wider"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right - Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                I am a{" "}
                <span className="text-purple-400 font-bold">Senior Network and Cybersecurity Architect</span>{" "}
                with over 12 years of experience designing and defending complex enterprise environments.
              </p>
              <p className="text-gray-400 leading-relaxed">
                From building Zero Trust architectures to running adversarial red team engagements,
                I specialize in staying ahead of nation-state threat actors and advanced persistent threats.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Currently integrating{" "}
                <span className="text-cyan-400 font-bold">AI/ML models</span> into threat intelligence
                pipelines to predict and neutralize attacks before they happen.
              </p>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  { label: "Location", value: "India 🇮🇳" },
                  { label: "Experience", value: "12+ Years" },
                  { label: "Focus", value: "Offensive + Defensive" },
                  { label: "Status", value: "🟢 Available" },
                ].map((item) => (
                  <div key={item.label} className="p-3 rounded-lg bg-purple-950/30 border border-purple-900/40">
                    <div className="text-xs text-gray-500">{item.label}</div>
                    <div className="text-sm text-white font-bold mt-1">{item.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="relative z-10 py-32 px-6 bg-purple-950/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-purple-400 text-sm tracking-widest mb-3">// CAPABILITIES</p>
            <h2 className="text-5xl md:text-7xl font-black text-white">SKILL MATRIX</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-xl border border-purple-900/40 bg-black/40 hover:border-purple-500/50 transition-all duration-300 group"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-bold text-sm tracking-wide">{skill.name}</span>
                  <span className="text-purple-400 font-black text-lg">{skill.level}%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-purple-600 to-cyan-500"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-purple-400 text-sm tracking-widest mb-3">// OPERATIONS</p>
            <h2 className="text-5xl md:text-7xl font-black text-white">PROJECTS</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className={`p-6 rounded-2xl border ${colorMap[project.color]} transition-all duration-300 cursor-pointer group`}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-white font-black text-xl">{project.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded font-bold border ${colorMap[project.color]}`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SOC DASHBOARD ===== */}
      <section id="soc" className="relative z-10 py-32 px-6 bg-purple-950/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-purple-400 text-sm tracking-widest mb-3">// LIVE DEMO</p>
            <h2 className="text-5xl md:text-7xl font-black text-white">SOC DASHBOARD</h2>
          </motion.div>

          {/* SOC Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Active Alerts", value: "47", color: "red" },
              { label: "Systems Online", value: "1,284", color: "green" },
              { label: "Threats Blocked", value: "892", color: "purple" },
              { label: "MTTD (min)", value: "2.3", color: "cyan" },
            ].map((s) => (
              <div key={s.label} className={`p-4 rounded-xl border ${colorMap[s.color]} text-center`}>
                <div className={`text-3xl font-black ${colorMap[s.color].split(" ")[0]}`}>{s.value}</div>
                <div className="text-xs text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Live Threat Feed */}
          <div className="rounded-2xl border border-purple-900/40 bg-black/60 overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-purple-900/40 bg-black/40">
              <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
              <span className="text-sm font-bold tracking-widest text-white">LIVE THREAT FEED</span>
              <span className="ml-auto text-xs text-gray-500">AUTO-UPDATING</span>
            </div>
            <div className="p-4 space-y-3 min-h-[220px]">
              <AnimatePresence>
                {liveFeed.map((threat, i) => (
                  <motion.div
                    key={`${threat.id}-${i}`}
                    initial={{ opacity: 0, x: -20, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: "auto" }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`flex items-center gap-4 p-3 rounded-lg border ${colorMap[threat.color]}`}
                  >
                    <span className={`text-xs font-black px-2 py-0.5 rounded ${colorMap[threat.color]}`}>
                      {threat.type}
                    </span>
                    <span className="text-sm text-gray-300 flex-1">{threat.msg}</span>
                    <span className="text-xs text-gray-600 font-mono">{threat.time}s ago</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="relative z-10 py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-purple-400 text-sm tracking-widest mb-3">// REACH OUT</p>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
              LET&apos;S WORK <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                TOGETHER
              </span>
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              Open to senior security roles, consulting engagements, and red team collaborations.
            </p>

            <div className="flex flex-wrap gap-4 justify-center mb-10">
              <a
                href="mailto:aritra@example.com"
                className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold tracking-widest text-sm rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40 hover:scale-105"
              >
                📧 EMAIL ME
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-purple-500/50 text-purple-300 hover:bg-purple-500/10 font-bold tracking-widest text-sm rounded-lg transition-all duration-300 hover:scale-105"
              >
                💼 LINKEDIN
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-gray-700 text-gray-300 hover:bg-white/5 font-bold tracking-widest text-sm rounded-lg transition-all duration-300 hover:scale-105"
              >
                🐙 GITHUB
              </a>
            </div>

            {/* Terminal-style contact box */}
            <div className="rounded-xl border border-purple-900/40 bg-black/60 p-6 text-left font-mono text-sm">
              <div className="flex gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="space-y-2 text-gray-400">
                <p><span className="text-purple-400">$</span> whoami</p>
                <p className="text-white pl-4">aritra_halder — security_architect</p>
                <p><span className="text-purple-400">$</span> cat contact.json</p>
                <p className="text-green-400 pl-4">{"{"}</p>
                <p className="text-gray-300 pl-8">&quot;email&quot;: <span className="text-yellow-300">&quot;aritra@example.com&quot;</span>,</p>
                <p className="text-gray-300 pl-8">&quot;linkedin&quot;: <span className="text-yellow-300">&quot;/in/aritra-halder&quot;</span>,</p>
                <p className="text-gray-300 pl-8">&quot;availability&quot;: <span className="text-green-400">&quot;OPEN&quot;</span></p>
                <p className="text-green-400 pl-4">{"}"}</p>
                <p><span className="text-purple-400">$</span> <span className="animate-pulse">_</span></p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="relative z-10 border-t border-purple-900/40 py-8 px-6 text-center">
        <p className="text-gray-600 text-sm font-mono">
          <span className="text-purple-500">&gt;</span> ARITRA HALDER © 2025 |{" "}
          <span className="text-purple-400">SECURE. INNOVATE. DOMINATE.</span>
        </p>
      </footer>
    </div>
  );
}
