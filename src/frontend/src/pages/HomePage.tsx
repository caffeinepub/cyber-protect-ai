import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  Bug,
  CheckCircle2,
  ChevronRight,
  Code,
  Cpu,
  Eye,
  FileText,
  Fish,
  Globe,
  Link as LinkIcon,
  Loader2,
  Lock,
  Mail,
  Monitor,
  Search,
  Server,
  Shield,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Wifi,
  XCircle,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import AIToolCard from "../components/AIToolCard";
import Navbar from "../components/Navbar";
import PasswordChecker from "../components/PasswordChecker";
import VulnerabilityScanner from "../components/VulnerabilityScanner";

const aiTools = [
  {
    icon: <Bug className="w-5 h-5" />,
    title: "Malware Detection",
    description:
      "Scan files and hashes for malware using VirusTotal's 70+ engines",
    placeholder: "Enter file hash or name to scan...",
    toolType: "malware" as const,
  },
  {
    icon: <LinkIcon className="w-5 h-5" />,
    title: "Link Checker",
    description: "Check URLs for threats, phishing, and malicious content",
    placeholder: "Enter URL to check...",
    toolType: "link" as const,
  },
  {
    icon: <Fish className="w-5 h-5" />,
    title: "Phishing Checker",
    description: "Detect phishing attempts in emails and messages",
    placeholder: "Paste email content or subject...",
    toolType: "phishing" as const,
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Email Checker",
    description: "Verify email addresses and check for spam risk",
    placeholder: "Enter email address...",
    toolType: "email" as const,
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: "IP Reputation Check",
    description: "Check IP addresses for abuse reports via AbuseIPDB",
    placeholder: "Enter IP address...",
    toolType: "ip" as const,
  },
];

const industryTools = [
  {
    name: "CrowdStrike Falcon",
    icon: <Shield className="w-5 h-5" />,
    category: "Endpoint",
    badge: "🔥 Hot",
    rating: 4.9,
    desc: "AI-native endpoint protection with real-time threat hunting and automated response.",
    url: "https://www.crowdstrike.com",
  },
  {
    name: "SentinelOne",
    icon: <Eye className="w-5 h-5" />,
    category: "EDR",
    badge: "⭐ Top Pick",
    rating: 4.8,
    desc: "Autonomous AI endpoint protection platform with real-time threat detection.",
    url: "https://www.sentinelone.com",
  },
  {
    name: "Darktrace",
    icon: <Brain className="w-5 h-5" />,
    category: "Network",
    badge: "⚡ Trending",
    rating: 4.8,
    desc: "Self-learning AI that detects and responds to cyber threats across the entire enterprise.",
    url: "https://www.darktrace.com",
  },
  {
    name: "Microsoft Sentinel",
    icon: <Monitor className="w-5 h-5" />,
    category: "Cloud SIEM",
    badge: "🌟 Popular",
    rating: 4.7,
    desc: "Cloud-native SIEM and SOAR with intelligent security analytics and threat intelligence.",
    url: "https://azure.microsoft.com/products/microsoft-sentinel",
  },
  {
    name: "Google Threat Intel",
    icon: <Search className="w-5 h-5" />,
    category: "Intelligence",
    badge: "🔍 Deep Dive",
    rating: 4.7,
    desc: "Industry-leading threat intelligence powered by Google's global threat data.",
    url: "https://cloud.google.com/security/products/threat-intelligence",
  },
  {
    name: "Cycode",
    icon: <Code className="w-5 h-5" />,
    category: "AppSec",
    badge: "🛡️ Dev-first",
    rating: 4.6,
    desc: "End-to-end application security platform for securing the software supply chain.",
    url: "https://cycode.com",
  },
  {
    name: "Palo Alto Cortex XDR",
    icon: <Cpu className="w-5 h-5" />,
    category: "XDR",
    badge: "🚀 Enterprise",
    rating: 4.8,
    desc: "Extended detection and response platform unifying data across endpoint, network, and cloud.",
    url: "https://www.paloaltonetworks.com/cortex/cortex-xdr",
  },
  {
    name: "Darktrace Detect",
    icon: <Activity className="w-5 h-5" />,
    category: "AI Defense",
    badge: "🤖 AI-Native",
    rating: 4.7,
    desc: "Autonomous AI system that learns normal network behavior and detects anomalies.",
    url: "https://www.darktrace.com",
  },
];

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Real-time Detection",
    desc: "AI analyzes billions of signals per second to catch threats before they impact your systems.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Zero-day Defense",
    desc: "Behavioral AI models identify unknown threats without relying on signature databases.",
  },
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Full Visibility",
    desc: "360° coverage across endpoints, network, cloud, and applications.",
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "Auto Response",
    desc: "Automated playbooks isolate and neutralize threats in milliseconds.",
  },
];

const studyStages = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Beginner",
    duration: "0–3 months",
    color: "oklch(0.65 0.16 160)",
    bgColor: "oklch(0.65 0.16 160 / 0.08)",
    borderColor: "oklch(0.65 0.16 160 / 0.3)",
    topics: [
      "Networking Fundamentals",
      "Linux Basics",
      "Security Core Concepts",
    ],
    ocid: "study.beginner",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Intermediate",
    duration: "3–9 months",
    color: "oklch(0.78 0.18 210)",
    bgColor: "oklch(0.78 0.18 210 / 0.08)",
    borderColor: "oklch(0.78 0.18 210 / 0.3)",
    topics: [
      "Web Security & OWASP Top 10",
      "Capture The Flag (CTFs)",
      "Penetration Testing Basics",
    ],
    ocid: "study.intermediate",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Advanced",
    duration: "9–18 months",
    color: "oklch(0.55 0.22 295)",
    bgColor: "oklch(0.55 0.22 295 / 0.08)",
    borderColor: "oklch(0.55 0.22 295 / 0.3)",
    topics: ["Malware Analysis", "Red & Blue Team Ops", "Cloud Security"],
    ocid: "study.advanced",
  },
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "Expert",
    duration: "18+ months",
    color: "oklch(0.75 0.18 55)",
    bgColor: "oklch(0.75 0.18 55 / 0.08)",
    borderColor: "oklch(0.75 0.18 55 / 0.3)",
    topics: [
      "Zero-day Research",
      "Bug Bounty Programs",
      "OSCP / CISSP Certifications",
    ],
    ocid: "study.expert",
  },
];

const SCAN_MESSAGES = [
  "Checking SSL certificate...",
  "Scanning for open ports...",
  "Analyzing HTTP headers...",
  "Checking malware databases...",
  "Verifying DNS records...",
  "Calculating threat score...",
];

type CheckStatus = "safe" | "warning" | "danger";
interface CheckResult {
  icon: React.ReactNode;
  label: string;
  status: CheckStatus;
  detail: string;
}

function generateResults(score: number): CheckResult[] {
  const r = () => Math.random();
  const safe = score < 30;
  const moderate = score >= 30 && score <= 70;

  const ssl: CheckStatus = safe || (moderate && r() > 0.4) ? "safe" : "danger";
  const ports: CheckStatus = safe
    ? "safe"
    : moderate && r() > 0.5
      ? "warning"
      : "danger";
  const malware: CheckStatus =
    safe || (moderate && r() > 0.6) ? "safe" : "danger";
  const phishing: CheckStatus = safe
    ? "safe"
    : moderate
      ? r() > 0.5
        ? "warning"
        : "safe"
      : "danger";
  const dns: CheckStatus = safe || (moderate && r() > 0.4) ? "safe" : "warning";
  const headers: CheckStatus = safe ? "safe" : moderate ? "warning" : "danger";

  return [
    {
      icon: <Lock className="w-5 h-5" />,
      label: "SSL Certificate",
      status: ssl,
      detail:
        ssl === "safe"
          ? "Valid certificate, TLS 1.3 enforced"
          : "Certificate expired or invalid",
    },
    {
      icon: <Server className="w-5 h-5" />,
      label: "Open Ports",
      status: ports,
      detail:
        ports === "safe"
          ? "No unnecessary ports exposed"
          : ports === "warning"
            ? "3 potentially exposed ports detected"
            : "Critical ports exposed to public",
    },
    {
      icon: <Bug className="w-5 h-5" />,
      label: "Malware Check",
      status: malware,
      detail:
        malware === "safe"
          ? "No malware signatures found"
          : "Malicious code detected in resources",
    },
    {
      icon: <Wifi className="w-5 h-5" />,
      label: "Phishing Detection",
      status: phishing,
      detail:
        phishing === "safe"
          ? "Not flagged in any database"
          : phishing === "warning"
            ? "Suspicious patterns detected"
            : "Flagged as phishing site",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      label: "DNS Security",
      status: dns,
      detail:
        dns === "safe"
          ? "DNSSEC enabled and verified"
          : "DNSSEC not configured",
    },
    {
      icon: <FileText className="w-5 h-5" />,
      label: "Security Headers",
      status: headers,
      detail:
        headers === "safe"
          ? "All critical headers present"
          : headers === "warning"
            ? "2 security headers missing"
            : "Multiple headers absent",
    },
  ];
}

const statusConfig = {
  safe: {
    label: "Safe",
    color: "oklch(0.65 0.16 160)",
    bg: "oklch(0.65 0.16 160 / 0.12)",
    Icon: CheckCircle2,
  },
  warning: {
    label: "Warning",
    color: "oklch(0.75 0.18 75)",
    bg: "oklch(0.75 0.18 75 / 0.12)",
    Icon: AlertTriangle,
  },
  danger: {
    label: "Danger",
    color: "oklch(0.65 0.22 25)",
    bg: "oklch(0.65 0.22 25 / 0.12)",
    Icon: XCircle,
  },
};

function scoreColor(score: number) {
  if (score < 30) return "oklch(0.65 0.16 160)";
  if (score <= 70) return "oklch(0.75 0.18 75)";
  return "oklch(0.65 0.22 25)";
}
function scoreLabel(score: number) {
  if (score < 30) return "Safe";
  if (score <= 70) return "Moderate Risk";
  return "High Risk";
}

function WebsiteScanner() {
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  const [results, setResults] = useState<CheckResult[] | null>(null);
  const [score, setScore] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startScan = () => {
    if (!url.trim()) {
      setUrlError("Please enter a website URL to scan.");
      return;
    }
    setUrlError("");
    setScanning(true);
    setProgress(0);
    setMsgIdx(0);
    setResults(null);

    const start = Date.now();
    const duration = 3000;
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);
      setMsgIdx(Math.floor((pct / 100) * (SCAN_MESSAGES.length - 1)));
      if (pct >= 100) {
        clearInterval(timerRef.current!);
        const generatedScore = Math.floor(Math.random() * 101);
        setScore(generatedScore);
        setResults(generateResults(generatedScore));
        setScanning(false);
      }
    }, 50);
  };

  useEffect(
    () => () => {
      if (timerRef.current) clearInterval(timerRef.current);
    },
    [],
  );

  const reset = () => {
    setUrl("");
    setResults(null);
    setProgress(0);
    setScanning(false);
    setUrlError("");
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-24 px-4"
      style={{ background: "oklch(0.10 0.02 250)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Search
              className="w-5 h-5"
              style={{ color: "oklch(0.78 0.18 210)" }}
            />
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "oklch(0.78 0.18 210)" }}
            >
              Threat Analysis
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-3">
            Website <span className="neon-heading">Security Scanner</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Instantly check any website for threats, vulnerabilities, and
            security risks
          </p>
        </div>

        {!scanning && !results && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card neon-border rounded-2xl p-6 md:p-8"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Globe
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                  style={{ color: "oklch(0.78 0.18 210)" }}
                />
                <input
                  data-ocid="scanner.url_input"
                  type="url"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    setUrlError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && startScan()}
                  placeholder="Enter website URL, e.g. https://example.com"
                  className="w-full pl-10 pr-4 h-12 rounded-xl bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none transition-all duration-200"
                  style={{
                    background: "oklch(0.14 0.025 250 / 0.8)",
                    border: urlError
                      ? "1px solid oklch(0.65 0.22 25 / 0.7)"
                      : "1px solid oklch(0.78 0.18 210 / 0.25)",
                    boxShadow: urlError
                      ? "0 0 8px oklch(0.65 0.22 25 / 0.3)"
                      : undefined,
                  }}
                />
              </div>
              <Button
                data-ocid="scanner.scan_button"
                className="cyber-btn h-12 px-7 gap-2 shrink-0"
                onClick={startScan}
              >
                <Shield className="w-4 h-4" /> Scan Now
              </Button>
            </div>
            {urlError && (
              <p
                className="mt-2 text-xs flex items-center gap-1"
                style={{ color: "oklch(0.65 0.22 25)" }}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> {urlError}
              </p>
            )}
            <p className="text-muted-foreground text-xs mt-3 text-center">
              Simulated scan — for demonstration purposes only
            </p>
          </motion.div>
        )}

        <AnimatePresence>
          {scanning && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="glass-card neon-border rounded-2xl p-8 scan-line"
            >
              <div className="flex flex-col items-center gap-6">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center animate-pulse-glow"
                  style={{
                    background: "oklch(0.78 0.18 210 / 0.1)",
                    border: "2px solid oklch(0.78 0.18 210 / 0.4)",
                  }}
                >
                  <Loader2
                    className="w-9 h-9 animate-spin"
                    style={{ color: "oklch(0.78 0.18 210)" }}
                  />
                </div>
                <div className="text-center">
                  <p className="font-display font-semibold text-foreground mb-1">
                    Scanning {url}
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: "oklch(0.78 0.18 210)" }}
                  >
                    {SCAN_MESSAGES[msgIdx]}
                  </p>
                </div>
                <div className="w-full max-w-sm">
                  <Progress value={progress} className="h-2" />
                  <p className="text-right text-xs text-muted-foreground mt-1">
                    {Math.round(progress)}%
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {results && !scanning && (
            <motion.div
              key="results"
              data-ocid="scanner.results"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-8"
            >
              <div className="glass-card neon-border rounded-2xl p-8 flex flex-col items-center gap-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Threat Score
                </p>
                <motion.div
                  data-ocid="scanner.score"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="relative w-36 h-36 flex items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(${scoreColor(score)} ${score}%, oklch(0.2 0.03 250) 0%)`,
                    padding: "4px",
                  }}
                >
                  <div
                    className="w-full h-full rounded-full flex flex-col items-center justify-center"
                    style={{ background: "oklch(0.13 0.025 250)" }}
                  >
                    <span
                      className="font-display font-bold text-4xl leading-none"
                      style={{ color: scoreColor(score) }}
                    >
                      {score}
                    </span>
                    <span className="text-xs text-muted-foreground mt-0.5">
                      / 100
                    </span>
                  </div>
                </motion.div>
                <div className="text-center">
                  <p
                    className="font-display font-bold text-xl"
                    style={{ color: scoreColor(score) }}
                  >
                    {scoreLabel(score)}
                  </p>
                  <p className="text-muted-foreground text-sm mt-1 max-w-xs">
                    Scanned:{" "}
                    <span className="text-foreground font-medium">{url}</span>
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {results.map((check, i) => {
                  const cfg = statusConfig[check.status];
                  return (
                    <motion.div
                      key={check.label}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="glass-card rounded-xl p-5 flex flex-col gap-3"
                      style={{ borderColor: `${cfg.color}30` }}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center"
                          style={{ background: cfg.bg, color: cfg.color }}
                        >
                          {check.icon}
                        </div>
                        <span
                          className="text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1"
                          style={{ background: cfg.bg, color: cfg.color }}
                        >
                          <cfg.Icon className="w-3 h-3" /> {cfg.label}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-foreground">
                          {check.label}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                          {check.detail}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <Button className="cyber-btn px-8 h-11 gap-2" onClick={reset}>
                  <Search className="w-4 h-4" /> Scan Again
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* ─── Hero ─── */}
        <section className="relative min-h-screen flex items-center justify-center cyber-grid overflow-hidden pt-16">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
              style={{ background: "oklch(0.78 0.18 210 / 0.06)" }}
            />
            <div
              className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full blur-3xl"
              style={{ background: "oklch(0.55 0.22 295 / 0.07)" }}
            />
          </div>
          <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                className="mb-6 border text-xs font-semibold px-4 py-1.5"
                style={{
                  background: "oklch(0.78 0.18 210 / 0.1)",
                  borderColor: "oklch(0.78 0.18 210 / 0.3)",
                  color: "oklch(0.78 0.18 210)",
                }}
              >
                🛡️ AI-Powered Protection · Next Generation
              </Badge>
              <h1 className="font-display font-bold text-5xl md:text-7xl text-foreground mb-6 leading-tight">
                Next-Gen AI <span className="neon-heading">Cybersecurity</span>
                <br />
                Platform
              </h1>
              <h2
                className="font-bold text-2xl md:text-3xl max-w-3xl mx-auto mb-4 leading-snug"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.78 0.18 210), oklch(0.55 0.22 295))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                AI-Powered Cybersecurity Tools to Protect Your Digital World
              </h2>
              <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                Detect, Prevent, and Defend using Artificial Intelligence.
                Enterprise-grade protection powered by machine learning and
                behavioral analytics.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/tools">
                  <Button
                    data-ocid="home.explore_tools_button"
                    size="lg"
                    className="cyber-btn px-8 h-12 text-base gap-2"
                  >
                    <Shield className="w-5 h-5" /> Explore Tools
                  </Button>
                </Link>
                <Link to="/features">
                  <Button
                    data-ocid="home.start_free_button"
                    variant="outline"
                    size="lg"
                    className="px-8 h-12 text-base border-border hover:border-[oklch(0.78_0.18_210)] hover:text-cyan gap-2"
                  >
                    Start Free <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── Website Security Scanner ─── */}
        <WebsiteScanner />

        {/* ─── AI Security Tools ─── */}
        <section
          className="py-24 px-4 cyber-grid-dense"
          style={{ background: "oklch(0.09 0.02 250)" }}
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <Shield
                  className="w-5 h-5"
                  style={{ color: "oklch(0.78 0.18 210)" }}
                />
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "oklch(0.78 0.18 210)" }}
                >
                  AI-Powered
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
                AI <span className="neon-heading">Security Tools</span>
              </h2>
              <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
                Real-time threat analysis powered by VirusTotal, AbuseIPDB, and
                heuristic AI engines.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiTools.map((tool, i) => (
                <motion.div
                  key={tool.toolType}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <AIToolCard
                    icon={tool.icon}
                    title={tool.title}
                    description={tool.description}
                    placeholder={tool.placeholder}
                    toolType={tool.toolType}
                    index={i + 1}
                  />
                </motion.div>
              ))}
              {/* Website Vulnerability Scanner */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: aiTools.length * 0.08 }}
              >
                <VulnerabilityScanner index={aiTools.length + 1} />
              </motion.div>
              {/* Password Strength Checker */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (aiTools.length + 1) * 0.08 }}
              >
                <PasswordChecker index={aiTools.length + 2} />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── Industry Tools ─── */}
        <section className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <TrendingUp
                  className="w-5 h-5"
                  style={{ color: "oklch(0.78 0.18 210)" }}
                />
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "oklch(0.78 0.18 210)" }}
                >
                  Trending Now
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
                Top AI Security{" "}
                <span className="neon-heading">Industry Tools</span>
              </h2>
              <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
                Most-used tools by security professionals worldwide this month.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {industryTools.map((tool, i) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  data-ocid={`trending.item.${i + 1}`}
                  className="glass-card neon-border tool-card-hover rounded-2xl p-5 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.78 0.18 210 / 0.15), oklch(0.55 0.22 295 / 0.15))",
                        color: "oklch(0.78 0.18 210)",
                      }}
                    >
                      {tool.icon}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-foreground mb-1 group-hover:text-cyan transition-colors">
                    {tool.name}
                  </h3>
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full mb-2 inline-block"
                    style={{
                      background: "oklch(0.78 0.18 210 / 0.1)",
                      color: "oklch(0.78 0.18 210)",
                    }}
                  >
                    {tool.category}
                  </span>
                  <p className="text-muted-foreground text-xs mb-3 leading-relaxed line-clamp-2">
                    {tool.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((j) => (
                        <Star
                          key={j}
                          className="w-3 h-3"
                          fill={
                            j <= Math.floor(tool.rating)
                              ? "oklch(0.78 0.18 55)"
                              : "none"
                          }
                          style={{ color: "oklch(0.78 0.18 55)" }}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">
                        {tool.rating}
                      </span>
                    </div>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold flex items-center gap-1 transition-colors"
                      style={{ color: "oklch(0.78 0.18 210)" }}
                    >
                      Visit <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Study Hub ─── */}
        <section
          className="py-24 px-4"
          style={{ background: "oklch(0.10 0.02 250)" }}
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <BookOpen
                  className="w-5 h-5"
                  style={{ color: "oklch(0.65 0.16 160)" }}
                />
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "oklch(0.65 0.16 160)" }}
                >
                  Zero to Hero
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
                Cybersecurity{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.16 160), oklch(0.78 0.18 210))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Study Hub
                </span>
              </h2>
              <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
                Master cybersecurity from the ground up — structured roadmap,
                AI-powered doubt clearing, and curated resources.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {studyStages.map((stage, i) => (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  data-ocid={`${stage.ocid}.card`}
                  className="glass-card rounded-2xl p-6 flex flex-col gap-4 hover:scale-[1.02] transition-all duration-300 group border"
                  style={{
                    background: stage.bgColor,
                    borderColor: stage.borderColor,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: stage.bgColor, color: stage.color }}
                    >
                      {stage.icon}
                    </div>
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        background: stage.bgColor,
                        color: stage.color,
                        border: `1px solid ${stage.borderColor}`,
                      }}
                    >
                      {stage.duration}
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-display font-bold text-lg mb-0.5"
                      style={{ color: stage.color }}
                    >
                      {stage.title}
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-1.5 flex-1">
                    {stage.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <ChevronRight
                          className="w-3.5 h-3.5 mt-0.5 shrink-0"
                          style={{ color: stage.color }}
                        />
                        {topic}
                      </li>
                    ))}
                  </ul>
                  <Link to="/study">
                    <Button
                      data-ocid={`${stage.ocid}.button`}
                      variant="outline"
                      size="sm"
                      className="w-full mt-auto gap-1.5 transition-all duration-200"
                      style={{
                        borderColor: stage.borderColor,
                        color: stage.color,
                      }}
                    >
                      Start Learning <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex justify-center"
            >
              <Link to="/study">
                <Button
                  data-ocid="study.goto_hub_button"
                  size="lg"
                  className="cyber-btn px-10 h-13 text-base gap-2"
                >
                  <BookOpen className="w-5 h-5" /> Go to Study Hub{" "}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ─── Features Grid ─── */}
        <section
          className="py-24 px-4"
          style={{ background: "oklch(0.12 0.02 250)" }}
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-3">
                Why Choose Cyber Protect <span className="text-cyan">AI</span>?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Military-grade AI security for the modern enterprise.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card tool-card-hover rounded-xl p-6 text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.78 0.18 210 / 0.15), oklch(0.55 0.22 295 / 0.15))",
                        color: "oklch(0.78 0.18 210)",
                      }}
                    >
                      {f.icon}
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {f.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 py-8 px-4 text-center">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
