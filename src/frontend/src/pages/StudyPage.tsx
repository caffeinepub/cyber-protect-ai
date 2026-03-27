import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronRight,
  Circle,
  ExternalLink,
  RotateCcw,
  Send,
  Shield,
  Sparkles,
  Star,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";

// ─── Study AI chatbot logic ───────────────────────────────────────────────────
interface StudyMessage {
  id: number;
  role: "user" | "bot";
  text: string;
}

const studyResponses: Array<{ patterns: string[]; reply: string }> = [
  {
    patterns: ["sql injection", "sqli", "sql"],
    reply:
      "🔐 SQL Injection (SQLi) is a web vulnerability where attackers inject malicious SQL code into input fields to manipulate database queries.\n\nTypes: In-band (Error-based, Union-based), Inferential (Blind), Out-of-band.\n\nPrevention:\n• Use parameterized queries / prepared statements\n• Input validation & sanitization\n• Least privilege database accounts\n• WAF protection\n\n📚 Best resource: PortSwigger Web Security Academy — https://portswigger.net/web-security/sql-injection",
  },
  {
    patterns: ["xss", "cross-site scripting", "cross site"],
    reply:
      "⚡ Cross-Site Scripting (XSS) allows attackers to inject malicious scripts into web pages viewed by other users.\n\nTypes:\n• Reflected XSS — script in URL, reflected off server\n• Stored XSS — script saved in database\n• DOM-based XSS — client-side DOM manipulation\n\nPrevention: Output encoding, Content Security Policy (CSP), input validation.\n\n📚 OWASP XSS Guide: https://owasp.org/www-community/attacks/xss/",
  },
  {
    patterns: ["ctf", "capture the flag", "capture flag"],
    reply:
      "🚩 CTF (Capture The Flag) competitions are cybersecurity challenges where you solve puzzles to find hidden 'flags'.\n\nCategories: Web, Crypto, Reverse Engineering, Pwn/Binary, Forensics, OSINT.\n\nWhere to start:\n• TryHackMe — beginner CTF rooms: https://tryhackme.com\n• CTFtime — upcoming competitions: https://ctftime.org\n• PicoCTF — free beginner CTF: https://picoctf.org\n\nTip: Start with TryHackMe's free rooms before jumping into competitive CTFs!",
  },
  {
    patterns: [
      "beginner",
      "start",
      "zero",
      "new to",
      "how to begin",
      "first step",
    ],
    reply:
      "🌟 Welcome to cybersecurity! Here's your Zero-to-Hero starting path:\n\n1️⃣ Learn Networking basics (TCP/IP, DNS, HTTP) — Professor Messer's free CompTIA Network+ course\n2️⃣ Get comfortable with Linux — TryHackMe Linux Fundamentals path\n3️⃣ Learn CompTIA Security+ concepts — free at Professor Messer's site\n4️⃣ Practice hands-on — TryHackMe beginner rooms\n5️⃣ First certification: CompTIA Security+ (vendor-neutral, widely recognized)\n\n📚 Best starting platform: https://tryhackme.com — it's free and beginner-friendly!",
  },
  {
    patterns: [
      "certification",
      "cert",
      "oscp",
      "ceh",
      "cissp",
      "comptia",
      "security+",
    ],
    reply:
      "🎓 Cybersecurity Certifications Guide:\n\n🟢 Beginner:\n• CompTIA Security+ — industry standard entry cert\n• CompTIA A+ & Network+ — for full foundational knowledge\n\n🔵 Intermediate:\n• CEH (Certified Ethical Hacker) — offensive security basics\n• eJPT (eLearnSecurity) — practical, affordable\n\n🟣 Advanced:\n• OSCP (Offensive Security Certified Professional) — gold standard for pentesters, very hands-on\n• CISSP — management + technical, 5 years experience required\n• CISM — for security management roles\n\n💡 Recommended path: Security+ → CEH/eJPT → OSCP",
  },
  {
    patterns: ["owasp", "owasp top 10", "top 10"],
    reply:
      "📋 OWASP Top 10 (2021) — Most critical web security risks:\n\n1. Broken Access Control\n2. Cryptographic Failures\n3. Injection (SQL, XSS, etc.)\n4. Insecure Design\n5. Security Misconfiguration\n6. Vulnerable & Outdated Components\n7. Identification & Authentication Failures\n8. Software & Data Integrity Failures\n9. Security Logging & Monitoring Failures\n10. Server-Side Request Forgery (SSRF)\n\n📚 Full guide: https://owasp.org/Top10/",
  },
  {
    patterns: ["network", "networking", "tcp", "ip", "dns", "http"],
    reply:
      "🌐 Networking Fundamentals for Cybersecurity:\n\nEssential concepts:\n• OSI Model (7 layers) — understand how data flows\n• TCP/IP — 3-way handshake, packet structure\n• DNS — how domain resolution works (DNS poisoning attacks!)\n• HTTP/HTTPS — request/response cycle, status codes\n• Ports & Protocols — 22 SSH, 80 HTTP, 443 HTTPS, 3389 RDP\n\nTools to learn:\n• Wireshark — packet analyzer (free)\n• Nmap — network scanner\n• Netcat — networking Swiss Army knife\n\n📚 Free resource: Professor Messer's Network+ course (YouTube, free)",
  },
  {
    patterns: [
      "malware",
      "virus",
      "ransomware",
      "reverse engineering",
      "malware analysis",
    ],
    reply:
      "🦠 Malware Analysis Basics:\n\nTypes of malware: Viruses, Worms, Trojans, Ransomware, Spyware, Rootkits, Botnets.\n\nAnalysis approaches:\n• Static Analysis — examining code without executing (strings, disassembly)\n• Dynamic Analysis — running malware in a controlled sandbox\n\nTools:\n• Cuckoo Sandbox — automated malware analysis (free)\n• IDA Pro / Ghidra — reverse engineering (Ghidra is free by NSA)\n• VirusTotal — online multi-AV scanner\n• ANY.RUN — interactive malware sandbox\n\n📚 Learn more: https://malware-traffic-analysis.net",
  },
  {
    patterns: ["linux", "kali", "terminal", "command line", "bash"],
    reply:
      "🐧 Linux for Cybersecurity — Essential Commands:\n\nFile navigation: ls, cd, pwd, find, locate\nFile operations: cat, grep, chmod, chown, cp, mv\nNetwork: ifconfig/ip, netstat, ss, ping, traceroute, curl\nProcess: ps, top, kill, systemctl\nPrivilege: sudo, su, /etc/sudoers\n\nKali Linux is the go-to for security work — comes pre-installed with 600+ security tools.\n\n📚 Learning path:\n1. TryHackMe Linux Fundamentals (free)\n2. OverTheWire Bandit wargame — https://overthewire.org/wargames/bandit/\n3. Kali Linux documentation — https://www.kali.org/docs/",
  },
  {
    patterns: ["python", "scripting", "coding", "programming"],
    reply:
      "🐍 Python for Cybersecurity:\n\nWhy Python? Fast to write, huge library ecosystem, used in most security tools.\n\nKey uses:\n• Network scanning & enumeration (socket, scapy)\n• Web scraping & automation (requests, BeautifulSoup)\n• Exploit development & shellcode\n• Log parsing & SIEM automation\n• Custom tool development\n\nEssential libraries: socket, os, sys, subprocess, requests, scapy, pwntools (CTF)\n\n📚 Resources:\n• Automate the Boring Stuff — https://automatetheboringstuff.com (free)\n• TryHackMe Python rooms\n• Black Hat Python (book) — excellent for offensive scripting",
  },
  {
    patterns: ["bug bounty", "bounty", "hackerone", "bugcrowd"],
    reply:
      "💰 Bug Bounty Hunting Guide:\n\nWhat is it? Companies pay researchers to find and report vulnerabilities in their systems.\n\nPlatforms:\n• HackerOne — https://hackerone.com (largest platform)\n• Bugcrowd — https://bugcrowd.com\n• Intigriti — European platform\n• Synack — invite-only, higher payouts\n\nGetting started:\n1. Master OWASP Top 10 vulnerabilities\n2. Practice on HackTheBox / TryHackMe\n3. Start with small programs on HackerOne\n4. Read disclosed reports to learn patterns\n\n⚠️ Always get written permission before testing!\n\n📚 Resource: https://portswigger.net/web-security — covers most bug bounty vulnerabilities",
  },
  {
    patterns: ["hello", "hi", "hey", "help", "greet"],
    reply:
      "👋 Hello! I'm your Cybersecurity Study Assistant.\n\nI can help you with:\n• Cybersecurity concepts & vulnerabilities\n• Learning path recommendations\n• Certification guidance\n• Tool explanations\n• CTF tips\n\nTry asking me:\n• What is SQL injection?\n• How do I start with CTFs?\n• Which cert is best for beginners?\n• Explain OWASP Top 10",
  },
];

let _studyMsgId = 100;

function getStudyReply(msg: string): string {
  const lower = msg.toLowerCase();
  for (const r of studyResponses) {
    if (r.patterns.some((p) => lower.includes(p))) return r.reply;
  }
  const topic = msg.length > 30 ? `${msg.substring(0, 30)}...` : msg;
  return `🤔 Great question about "${topic}"!\n\nFor the most accurate guidance on this topic, I recommend:\n• TryHackMe — https://tryhackme.com (interactive learning)\n• PortSwigger Web Security Academy — https://portswigger.net/web-security (free)\n• OWASP — https://owasp.org (security standards)\n\nKeep learning — every expert was once a beginner! 💪`;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const roadmapStages = [
  {
    id: 1,
    title: "Beginner",
    duration: "0–3 months",
    color: "oklch(0.65 0.16 160)",
    colorDim: "oklch(0.65 0.16 160 / 0.15)",
    colorBorder: "oklch(0.65 0.16 160 / 0.3)",
    icon: Shield,
    description:
      "Build the foundation — understand how the internet works, get comfortable with Linux, and learn the core security concepts.",
    topics: [
      "Networking basics (TCP/IP, DNS, HTTP/HTTPS)",
      "Linux fundamentals & command line",
      "CIA Triad, firewalls & basic security concepts",
      "Python scripting basics",
      "CompTIA Security+ concepts",
    ],
  },
  {
    id: 2,
    title: "Intermediate",
    duration: "3–9 months",
    color: "oklch(0.78 0.15 210)",
    colorDim: "oklch(0.78 0.15 210 / 0.15)",
    colorBorder: "oklch(0.78 0.15 210 / 0.3)",
    icon: Target,
    description:
      "Go offensive and defensive — explore web vulnerabilities, penetration testing tools, and start participating in CTFs.",
    topics: [
      "Web application security & OWASP Top 10",
      "Network penetration testing",
      "Cryptography fundamentals",
      "Tools: Wireshark, Nmap, Metasploit, Burp Suite",
      "CTF competitions (TryHackMe, HackTheBox)",
    ],
  },
  {
    id: 3,
    title: "Advanced",
    duration: "9–18 months",
    color: "oklch(0.55 0.18 295)",
    colorDim: "oklch(0.55 0.18 295 / 0.15)",
    colorBorder: "oklch(0.55 0.18 295 / 0.3)",
    icon: Zap,
    description:
      "Master specialized domains — malware analysis, cloud security, red/blue team operations, and real-world exploitation.",
    topics: [
      "Advanced exploitation techniques & buffer overflows",
      "Malware analysis & reverse engineering",
      "Cloud security (AWS/Azure/GCP)",
      "Red team vs. Blue team operations",
      "OSCP preparation & advanced CTFs",
    ],
  },
  {
    id: 4,
    title: "Expert",
    duration: "18+ months",
    color: "oklch(0.75 0.18 55)",
    colorDim: "oklch(0.75 0.18 55 / 0.15)",
    colorBorder: "oklch(0.75 0.18 55 / 0.3)",
    icon: Trophy,
    description:
      "Reach the pinnacle — zero-day research, bug bounty, prestigious certifications, and designing security architectures.",
    topics: [
      "Zero-day vulnerability research",
      "Bug bounty hunting (HackerOne, Bugcrowd)",
      "OSCP, CEH, CISSP certifications",
      "Threat hunting & threat intelligence",
      "Security architecture design",
    ],
  },
];

const resources = [
  {
    name: "TryHackMe",
    url: "https://tryhackme.com",
    category: "Platform",
    description:
      "Gamified, hands-on cybersecurity learning with guided rooms. Perfect for absolute beginners.",
    level: "Beginner",
    levelColor: "oklch(0.65 0.16 160)",
  },
  {
    name: "Hack The Box",
    url: "https://hackthebox.com",
    category: "Platform",
    description:
      "Real-world hacking labs and machines to practice penetration testing skills.",
    level: "Intermediate+",
    levelColor: "oklch(0.78 0.15 210)",
  },
  {
    name: "PortSwigger Web Security Academy",
    url: "https://portswigger.net/web-security",
    category: "Course",
    description:
      "100% free web security training by the makers of Burp Suite. Industry's best web hacking resource.",
    level: "All Levels",
    levelColor: "oklch(0.55 0.18 295)",
  },
  {
    name: "OWASP",
    url: "https://owasp.org",
    category: "Reference",
    description:
      "Open security standards, the famous Top 10 vulnerabilities list, and comprehensive guides.",
    level: "All Levels",
    levelColor: "oklch(0.55 0.18 295)",
  },
  {
    name: "Cybrary",
    url: "https://cybrary.it",
    category: "Course",
    description:
      "Free and paid cybersecurity courses covering certifications, tools, and career paths.",
    level: "All Levels",
    levelColor: "oklch(0.55 0.18 295)",
  },
  {
    name: "SANS Internet Storm Center",
    url: "https://isc.sans.edu",
    category: "News",
    description:
      "Daily threat intelligence, security news, and research from SANS Institute professionals.",
    level: "Intermediate+",
    levelColor: "oklch(0.78 0.15 210)",
  },
  {
    name: "Coursera Cybersecurity",
    url: "https://coursera.org/browse/information-technology/security",
    category: "Course",
    description:
      "University-level cybersecurity courses from Google, IBM, and top academic institutions.",
    level: "All Levels",
    levelColor: "oklch(0.55 0.18 295)",
  },
  {
    name: "CompTIA Learning",
    url: "https://comptia.org",
    category: "Certification",
    description:
      "Official training materials for Security+, Network+, CySA+, and CASP+ certifications.",
    level: "All Levels",
    levelColor: "oklch(0.55 0.18 295)",
  },
  {
    name: "Offensive Security",
    url: "https://offensive-security.com",
    category: "Certification",
    description:
      "Home of OSCP, the gold standard penetration testing certification. Advanced, hands-on training.",
    level: "Advanced",
    levelColor: "oklch(0.65 0.22 25)",
  },
  {
    name: "TCM Security Academy",
    url: "https://academy.tcm-sec.com",
    category: "Course",
    description:
      "Affordable, practical ethical hacking courses by industry professionals. Highly recommended.",
    level: "Beginner–Intermediate",
    levelColor: "oklch(0.65 0.16 160)",
  },
  {
    name: "PentesterLab",
    url: "https://pentesterlab.com",
    category: "Platform",
    description:
      "Web penetration testing exercises with detailed explanations and progressive difficulty.",
    level: "All Levels",
    levelColor: "oklch(0.55 0.18 295)",
  },
  {
    name: "CTFtime",
    url: "https://ctftime.org",
    category: "Community",
    description:
      "Complete calendar of CTF competitions worldwide with team rankings and writeup archives.",
    level: "Intermediate+",
    levelColor: "oklch(0.78 0.15 210)",
  },
  {
    name: "DFIR.training",
    url: "https://dfir.training",
    category: "Reference",
    description:
      "Curated tools and resources for digital forensics and incident response (DFIR) professionals.",
    level: "Intermediate",
    levelColor: "oklch(0.78 0.15 210)",
  },
  {
    name: "CyberDefenders",
    url: "https://cyberdefenders.org",
    category: "Platform",
    description:
      "Blue team labs focused on SOC analysis, threat hunting, and incident response skills.",
    level: "Intermediate",
    levelColor: "oklch(0.78 0.15 210)",
  },
  {
    name: "IppSec YouTube",
    url: "https://youtube.com/@ippsec",
    category: "Video",
    description:
      "Detailed Hack The Box machine walkthroughs. Best way to learn methodology and techniques.",
    level: "Intermediate+",
    levelColor: "oklch(0.78 0.15 210)",
  },
];

const quickQuestions = [
  "What is SQL injection?",
  "How to start with CTFs?",
  "Best cert for beginners?",
  "Explain OWASP Top 10",
];

const PROGRESS_KEY = "cyberprotect-study-progress";

function loadProgress(): Set<string> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

function saveProgress(completed: Set<string>) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify([...completed]));
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function StudyPage() {
  const [messages, setMessages] = useState<StudyMessage[]>([
    {
      id: _studyMsgId++,
      role: "bot",
      text: "👋 Hi! I'm your Cybersecurity Study Assistant. Ask me about concepts, tools, certifications, or how to start your learning journey!",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Progress tracking
  const [completed, setCompleted] = useState<Set<string>>(() => loadProgress());

  const totalTopics = roadmapStages.reduce(
    (sum, s) => sum + s.topics.length,
    0,
  );
  const completedCount = completed.size;
  const allDone = completedCount === totalTopics;

  const toggleTopic = (stageId: number, topicIdx: number) => {
    const key = `${stageId}-${topicIdx}`;
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      saveProgress(next);
      return next;
    });
  };

  const resetProgress = () => {
    setCompleted(new Set());
    localStorage.removeItem(PROGRESS_KEY);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional scroll trigger
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, typing]);

  const send = async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg) return;
    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: _studyMsgId++, role: "user", text: msg },
    ]);
    setTyping(true);
    await new Promise((r) => setTimeout(r, 700 + Math.random() * 500));
    setTyping(false);
    setMessages((prev) => [
      ...prev,
      { id: _studyMsgId++, role: "bot", text: getStudyReply(msg) },
    ]);
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: "oklch(0.08 0.02 250)" }}
    >
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative pt-32 pb-20 px-4 text-center overflow-hidden"
        data-ocid="study.section"
      >
        {/* background grid */}
        <div className="absolute inset-0 cyber-grid opacity-40 pointer-events-none" />
        {/* glow orbs */}
        <div
          className="absolute top-20 left-1/4 w-72 h-72 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.78 0.15 210 / 0.12), transparent 70%)",
          }}
        />
        <div
          className="absolute top-20 right-1/4 w-72 h-72 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.55 0.18 295 / 0.12), transparent 70%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-6 text-xs font-medium"
            style={{
              borderColor: "oklch(0.78 0.15 210 / 0.3)",
              color: "oklch(0.78 0.15 210)",
              background: "oklch(0.78 0.15 210 / 0.08)",
            }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Zero to Hero Learning Path
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Cybersecurity{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.15 210), oklch(0.55 0.18 295))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Study Hub
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Your complete roadmap to mastering cybersecurity — from absolute
            beginner to industry expert.
          </p>
        </motion.div>
      </section>

      {/* ── Roadmap ───────────────────────────────────────────────────────── */}
      <section
        className="px-4 pb-20 max-w-7xl mx-auto"
        data-ocid="study.roadmap.section"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold mb-3">
            Your <span className="text-cyan">Learning Path</span>
          </h2>
          <p className="text-muted-foreground">
            Follow the stages at your own pace — each builds on the previous.
          </p>
        </motion.div>

        {/* ── Overall Progress Banner ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl px-6 py-4"
          style={{
            background: allDone
              ? "oklch(0.75 0.18 55 / 0.1)"
              : "oklch(0.78 0.15 210 / 0.08)",
            border: `1px solid ${
              allDone
                ? "oklch(0.75 0.18 55 / 0.35)"
                : "oklch(0.78 0.15 210 / 0.25)"
            }`,
          }}
          data-ocid="study.roadmap.panel"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{allDone ? "🏆" : "🔥"}</span>
            <div>
              <p
                className="font-bold text-sm"
                style={{
                  color: allDone
                    ? "oklch(0.75 0.18 55)"
                    : "oklch(0.78 0.15 210)",
                }}
              >
                {allDone
                  ? "🏆 All topics completed!"
                  : `${completedCount} / ${totalTopics} topics completed — Keep going!`}
              </p>
              {!allDone && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  {Math.round((completedCount / totalTopics) * 100)}% through
                  your zero-to-hero journey
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="flex-1 sm:w-48">
              <Progress
                value={(completedCount / totalTopics) * 100}
                className="h-2"
                style={{
                  // @ts-ignore CSS custom property
                  "--progress-color": allDone
                    ? "oklch(0.75 0.18 55)"
                    : "oklch(0.78 0.15 210)",
                }}
              />
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={resetProgress}
              data-ocid="study.roadmap.delete_button"
              className="text-xs gap-1.5 text-muted-foreground hover:text-foreground flex-shrink-0"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {roadmapStages.map((stage, i) => {
            const Icon = stage.icon;
            const stageCompleted = stage.topics.filter((_, ti) =>
              completed.has(`${stage.id}-${ti}`),
            ).length;
            const stagePct = Math.round(
              (stageCompleted / stage.topics.length) * 100,
            );

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`study.roadmap.item.${i + 1}`}
                className="relative rounded-2xl p-6 flex flex-col gap-4"
                style={{
                  background: stage.colorDim,
                  border: `1px solid ${stage.colorBorder}`,
                  backdropFilter: "blur(12px)",
                }}
              >
                {/* stage number */}
                <div
                  className="absolute -top-3 -left-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: stage.color,
                    color: "oklch(0.08 0.02 250)",
                  }}
                >
                  {stage.id}
                </div>

                <div className="flex items-start justify-between">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: stage.colorDim,
                      border: `1px solid ${stage.colorBorder}`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: stage.color }} />
                  </div>
                  <Badge
                    className="text-xs"
                    style={{
                      background: stage.colorDim,
                      color: stage.color,
                      border: `1px solid ${stage.colorBorder}`,
                    }}
                  >
                    {stage.duration}
                  </Badge>
                </div>

                <div>
                  <h3
                    className="font-bold text-lg mb-1"
                    style={{ color: stage.color }}
                  >
                    {stage.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                {/* Topics — clickable checkboxes */}
                <ul className="space-y-2 flex-1">
                  {stage.topics.map((topic, ti) => {
                    const topicKey = `${stage.id}-${ti}`;
                    const isDone = completed.has(topicKey);
                    return (
                      <li key={topic}>
                        <button
                          type="button"
                          className="flex items-start gap-2 text-xs cursor-pointer select-none group/topic w-full text-left"
                          onClick={() => toggleTopic(stage.id, ti)}
                          onKeyDown={(e) =>
                            e.key === " " && toggleTopic(stage.id, ti)
                          }
                          data-ocid={`study.roadmap.checkbox.${i + 1}`}
                        >
                          {isDone ? (
                            <CheckCircle2
                              className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 transition-all"
                              style={{ color: stage.color }}
                            />
                          ) : (
                            <Circle
                              className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 opacity-40 transition-all group-hover/topic:opacity-70"
                              style={{ color: stage.color }}
                            />
                          )}
                          <span
                            className="transition-all leading-relaxed"
                            style={{
                              color: isDone
                                ? "oklch(0.55 0.04 240)"
                                : "oklch(0.85 0.02 240)",
                              textDecoration: isDone ? "line-through" : "none",
                            }}
                          >
                            {topic}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Per-stage progress bar */}
                <div className="mt-1 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {stageCompleted}/{stage.topics.length} completed
                    </span>
                    <span
                      className="font-semibold"
                      style={{ color: stage.color }}
                    >
                      {stagePct}%
                    </span>
                  </div>
                  <div
                    className="w-full h-1.5 rounded-full overflow-hidden"
                    style={{ background: stage.colorDim }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: stage.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${stagePct}%` }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                  </div>
                </div>

                <Button
                  size="sm"
                  className="w-full mt-2 font-semibold gap-1.5"
                  style={{
                    background: stage.color,
                    color: "oklch(0.08 0.02 250)",
                  }}
                  data-ocid={`study.roadmap.primary_button.${i + 1}`}
                  onClick={() =>
                    window.open(
                      "https://tryhackme.com",
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                >
                  Start Learning <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Resources ─────────────────────────────────────────────────────── */}
      <section
        className="px-4 pb-20 max-w-7xl mx-auto"
        data-ocid="study.resources.section"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-3">
            Learning{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.15 210), oklch(0.55 0.18 295))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Resources
            </span>
          </h2>
          <p className="text-muted-foreground">
            Curated online platforms, courses, and communities to accelerate
            your learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {resources.map((res, i) => (
            <motion.div
              key={res.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.07 }}
              data-ocid={`study.resources.item.${i + 1}`}
              className="glass-card rounded-2xl p-5 flex flex-col gap-3 hover:border-[oklch(0.78_0.15_210/0.35)] transition-all duration-300 group"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "oklch(0.78 0.15 210 / 0.12)",
                      border: "1px solid oklch(0.78 0.15 210 / 0.2)",
                    }}
                  >
                    <Star className="w-4 h-4 text-cyan" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm text-foreground truncate">
                      {res.name}
                    </h3>
                    <span
                      className="text-xs"
                      style={{ color: "oklch(0.55 0.04 240)" }}
                    >
                      {res.category}
                    </span>
                  </div>
                </div>
                <Badge
                  className="text-[10px] flex-shrink-0"
                  style={{
                    background: `${res.levelColor}1A`,
                    color: res.levelColor,
                    border: `1px solid ${res.levelColor}40`,
                  }}
                >
                  {res.level}
                </Badge>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                {res.description}
              </p>

              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid={`study.resources.button.${i + 1}`}
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full gap-1.5 text-xs border-border hover:border-[oklch(0.78_0.15_210/0.5)] hover:text-cyan group-hover:border-[oklch(0.78_0.15_210/0.4)] transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Visit Resource
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Study AI Chatbot ──────────────────────────────────────────────── */}
      <section
        className="px-4 pb-24 max-w-4xl mx-auto"
        data-ocid="study.chatbot.section"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold mb-3">
            Ask the <span className="text-cyan">Study AI</span>
          </h2>
          <p className="text-muted-foreground">
            Get instant answers to your cybersecurity questions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden"
          style={{
            background: "oklch(0.12 0.022 250)",
            border: "1px solid oklch(0.78 0.15 210 / 0.2)",
            boxShadow: "0 0 40px oklch(0.78 0.15 210 / 0.08)",
          }}
          data-ocid="study.chatbot.panel"
        >
          {/* Chat header */}
          <div
            className="flex items-center gap-3 px-6 py-4 border-b"
            style={{
              borderColor: "oklch(0.78 0.15 210 / 0.15)",
              background:
                "linear-gradient(135deg, oklch(0.78 0.15 210 / 0.07), oklch(0.55 0.18 295 / 0.07))",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.15 210), oklch(0.55 0.18 295))",
              }}
            >
              <Bot
                className="w-5 h-5"
                style={{ color: "oklch(0.08 0.02 250)" }}
              />
            </div>
            <div>
              <p className="font-bold text-foreground flex items-center gap-2">
                Study Assistant
                <Sparkles className="w-4 h-4 text-cyan" />
              </p>
              <p className="text-xs text-muted-foreground">
                Ask anything about cybersecurity concepts, tools, or career
                paths
              </p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[oklch(0.65_0.16_160)] animate-pulse" />
              <span
                className="text-xs"
                style={{ color: "oklch(0.65 0.16 160)" }}
              >
                Online
              </span>
            </div>
          </div>

          {/* Quick questions */}
          <div className="px-6 pt-4 flex flex-wrap gap-2">
            {quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                data-ocid="study.chatbot.toggle"
                className="text-xs px-3 py-1.5 rounded-full border transition-all hover:border-[oklch(0.78_0.15_210/0.6)] hover:text-cyan"
                style={{
                  borderColor: "oklch(0.78 0.15 210 / 0.25)",
                  color: "oklch(0.70 0.05 240)",
                  background: "oklch(0.78 0.15 210 / 0.05)",
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages */}
          <ScrollArea className="h-[350px] px-6 py-4">
            <div className="space-y-4">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  {m.role === "bot" && (
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: "oklch(0.55 0.18 295 / 0.2)",
                        color: "oklch(0.55 0.18 295)",
                      }}
                    >
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className="max-w-[80%] rounded-2xl px-4 py-3 text-xs leading-relaxed whitespace-pre-line"
                    style={
                      m.role === "user"
                        ? {
                            background:
                              "linear-gradient(135deg, oklch(0.78 0.15 210), oklch(0.55 0.18 295))",
                            color: "oklch(0.08 0.02 250)",
                            fontWeight: 500,
                          }
                        : {
                            background: "oklch(0.17 0.025 250)",
                            color: "oklch(0.88 0.02 240)",
                          }
                    }
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              <AnimatePresence>
                {typing && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-3"
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center"
                      style={{
                        background: "oklch(0.55 0.18 295 / 0.2)",
                        color: "oklch(0.55 0.18 295)",
                      }}
                    >
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                    <div
                      className="rounded-2xl px-4 py-3"
                      style={{ background: "oklch(0.17 0.025 250)" }}
                    >
                      <div className="flex gap-1 items-center h-4">
                        {[0, 1, 2].map((j) => (
                          <span
                            key={j}
                            className="w-1.5 h-1.5 rounded-full animate-bounce"
                            style={{
                              background: "oklch(0.78 0.15 210)",
                              animationDelay: `${j * 0.15}s`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={bottomRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div
            className="px-6 py-4 border-t flex gap-3"
            style={{ borderColor: "oklch(0.78 0.15 210 / 0.15)" }}
          >
            <Input
              data-ocid="study.chatbot.search_input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about cybersecurity concepts, tools, career paths..."
              className="flex-1 bg-input border-border text-sm"
            />
            <Button
              data-ocid="study.chatbot.primary_button"
              onClick={() => send()}
              disabled={!input.trim()}
              className="cyber-btn px-4 gap-1.5"
            >
              <Send className="w-4 h-4" />
              Send
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan hover:underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
