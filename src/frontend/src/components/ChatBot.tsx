import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Key, Save, Send, Settings, Shield, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
}

const SYSTEM_PROMPT =
  "You are CyberAI, an expert cybersecurity assistant for Cyber Protect AI platform. You help users with: phishing detection, account security, malware analysis, network security, password best practices, incident response, CVE analysis, and general cybersecurity advice. Be concise, technical when needed, and always prioritize user safety. Format responses clearly with bullet points when listing items.";

const localResponses: Array<{ patterns: string[]; reply: string }> = [
  {
    patterns: [
      "phishing",
      "phish",
      "fake email",
      "suspicious email",
      "email scam",
      "is this email",
    ],
    reply:
      "🎣 **Phishing Detection Guide**\n\nRed flags to check:\n• Urgent/threatening language ('Your account will be suspended')\n• Sender domain doesn't match the company (e.g., support@paypa1.com)\n• Mismatched or hoverable links (hover to see real URL)\n• Generic greetings like 'Dear Customer'\n• Requests for passwords, SSNs, or credit cards via email\n\n**Action:** Never click links directly — go to the website manually. Use our Phishing Checker tool above for instant analysis.",
  },
  {
    patterns: [
      "secure my account",
      "account security",
      "protect account",
      "account hacked",
      "account compromised",
    ],
    reply:
      "🔐 **Account Security Checklist**\n\n1. **Enable MFA** — Use an authenticator app (not SMS)\n2. **Strong passwords** — 16+ chars, unique per site (use a password manager)\n3. **Check for breaches** — Visit haveibeenpwned.com\n4. **Review active sessions** — Log out unknown devices\n5. **Recovery options** — Update backup email/phone\n6. **Revoke app permissions** — Remove unused third-party access\n\nMost critical: Enable MFA first — it blocks 99.9% of automated attacks.",
  },
  {
    patterns: ["password", "passphrase", "credential", "login security"],
    reply:
      "🔑 **Password Security Best Practices**\n\n• Use 16+ character unique passwords for every account\n• Adopt a password manager: Bitwarden (free), 1Password, or Dashlane\n• Use passphrases: 'correct-horse-battery-staple' > 'P@ssw0rd'\n• Never reuse passwords — 1 breach exposes all accounts\n• Enable 2FA/MFA on everything possible\n• Rotate passwords after any suspected breach",
  },
  {
    patterns: [
      "malware",
      "virus",
      "ransomware",
      "trojan",
      "spyware",
      "infected",
    ],
    reply:
      "🦠 **Malware Response Guide**\n\n**If infected:**\n1. Disconnect from the internet immediately\n2. Don't turn off the PC (preserves forensic evidence)\n3. Boot into Safe Mode\n4. Run offline scanner: Windows Defender Offline or Malwarebytes\n5. Check startup programs and Task Manager for suspicious processes\n\n**Prevention:**\n• Keep OS and software updated\n• Use our Malware Detection tool for quick hash checks\n• Enable real-time protection\n• Don't run email attachments without scanning",
  },
  {
    patterns: ["vpn", "virtual private network", "privacy"],
    reply:
      "🌐 **VPN Recommendations**\n\n**For privacy:** Mullvad or ProtonVPN (zero-log audited)\n**For speed:** ExpressVPN or NordVPN\n**Free option:** Proton VPN free tier\n\nA VPN encrypts your traffic and masks your IP — essential on public WiFi. It doesn't make you anonymous — pair with browser privacy settings.",
  },
  {
    patterns: ["2fa", "mfa", "two factor", "authenticator", "totp", "otp"],
    reply:
      "📱 **Two-Factor Authentication (2FA)**\n\n**Best to worst:**\n1. Hardware key (YubiKey) — Most secure\n2. Authenticator app (Google Auth, Authy, Aegis) — Excellent\n3. Push notification — Good\n4. SMS code — Weak (SIM swap vulnerable)\n\n**Setup:** Enable 2FA on email first (it's the master key), then banking, social media, and work accounts.",
  },
  {
    patterns: ["firewall", "network security", "ids", "ips", "intrusion"],
    reply:
      "🛡️ **Firewall & Network Security**\n\n**Home users:** Windows Defender Firewall + router firewall enabled\n**Advanced:** pfSense or OPNsense for custom rules\n**Enterprise:** Palo Alto, Fortinet, or Cisco ASA\n\n**Key practices:**\n• Segment your network (IoT devices on separate VLAN)\n• Disable UPnP on router\n• Use DNS-level blocking (Pi-hole or NextDNS)\n• Monitor outbound connections for data exfiltration",
  },
  {
    patterns: ["encrypt", "encryption", "ssl", "tls", "https", "certificate"],
    reply:
      "🔒 **Encryption Guide**\n\n**For files:** VeraCrypt (free, open-source) or BitLocker (Windows Pro)\n**For communication:** Signal (messaging), ProtonMail (email)\n**For storage:** Enable full-disk encryption on all devices\n\n**TLS/HTTPS:** Always verify the padlock on sensitive sites. Check certificates with SSL Labs (ssllabs.com/ssltest). Valid certificate ≠ safe website — phishing sites use HTTPS too.",
  },
  {
    patterns: ["sql injection", "sqli", "database attack", "sql"],
    reply:
      "💉 **SQL Injection**\n\nSQL injection lets attackers manipulate database queries by injecting malicious SQL code.\n\n**Prevention (developers):**\n• Use parameterized queries / prepared statements\n• Implement input validation and sanitization\n• Apply least-privilege database accounts\n• Use a WAF (Web Application Firewall)\n\n**Testing:** Use SQLMap for authorized penetration testing. OWASP WebGoat for practice.",
  },
  {
    patterns: ["xss", "cross-site scripting", "script injection"],
    reply:
      "⚡ **Cross-Site Scripting (XSS)**\n\nXSS injects malicious scripts into web pages viewed by other users.\n\n**Types:**\n• Reflected — Script in URL parameter\n• Stored — Script saved in database\n• DOM-based — Client-side JS manipulation\n\n**Prevention:**\n• Encode all output (HTML entities)\n• Content Security Policy (CSP) headers\n• HTTPOnly and Secure cookie flags\n• Validate and sanitize all inputs",
  },
  {
    patterns: ["ctf", "capture the flag", "hacking challenge", "wargame"],
    reply:
      "🚩 **CTF & Practice Platforms**\n\n**Beginner:** PicoCTF, CTFlearn, OverTheWire (Bandit)\n**Intermediate:** TryHackMe (structured paths), HackTheBox\n**Advanced:** HackTheBox Pro Labs, PWNABLE.kr, ImaginaryCTF\n\n**Categories to practice:** Web, Crypto, Forensics, Binary Exploitation, Reverse Engineering, OSINT\n\nStart with TryHackMe's 'Complete Beginner' path — it's the best structured intro.",
  },
  {
    patterns: [
      "certification",
      "certificate",
      "cert",
      "comptia",
      "ceh",
      "cissp",
      "oscp",
    ],
    reply:
      "📜 **Cybersecurity Certifications Roadmap**\n\n**Entry level:** CompTIA Security+, CompTIA A+\n**Intermediate:** CEH (Ethical Hacker), GCIH, eJPT\n**Advanced:** OSCP (most respected for pentesting), CISSP (management)\n**Cloud:** AWS Security, Azure Security Engineer\n\n**Recommended path:** Security+ → eJPT/CEH → OSCP for a pentesting career.",
  },
  {
    patterns: [
      "incident response",
      "breach",
      "data breach",
      "ir plan",
      "what to do if hacked",
    ],
    reply:
      "🚨 **Incident Response Steps**\n\n1. **Identify** — Detect the incident (SIEM alerts, user reports)\n2. **Contain** — Isolate affected systems from network\n3. **Eradicate** — Remove malware, close attack vectors\n4. **Recover** — Restore from clean backups, monitor\n5. **Lessons learned** — Document and improve defenses\n\n**Immediately:**\n• Change all passwords from a clean device\n• Enable MFA everywhere\n• Contact your bank if financial data exposed\n• Report to relevant authorities if required",
  },
  {
    patterns: ["zero day", "0day", "cve", "vulnerability", "patch", "exploit"],
    reply:
      "🔴 **Zero-Day & Vulnerability Management**\n\n**Zero-day:** A vulnerability with no official patch yet — highly dangerous\n**CVE:** Common Vulnerabilities and Exposures — standardized ID system\n\n**Best practices:**\n• Patch within 24-72 hours for critical CVEs\n• Subscribe to CISA advisories and vendor security bulletins\n• Use Shodan to check your external attack surface\n• Run Nessus or OpenVAS for internal vulnerability scanning\n\nCheck CVE details at: nvd.nist.gov",
  },
  {
    patterns: ["dark web", "darkweb", "tor", "onion"],
    reply:
      "🕵️ **Dark Web & Tor**\n\nThe dark web requires Tor browser to access .onion sites. It's not inherently illegal — used by journalists, activists, and privacy-conscious users.\n\n**Security if using Tor:**\n• Never install plugins in Tor Browser\n• Don't maximize the window (fingerprinting)\n• Avoid logging into personal accounts\n• Use Tails OS for maximum anonymity\n\n**For monitoring:** Use Have I Been Pwned or dark web monitoring services to check if your data is exposed.",
  },
  {
    patterns: [
      "social engineering",
      "pretexting",
      "vishing",
      "smishing",
      "baiting",
    ],
    reply:
      "🎭 **Social Engineering Attacks**\n\n**Types:**\n• **Phishing** — Email-based deception\n• **Vishing** — Voice/phone scams\n• **Smishing** — SMS-based attacks\n• **Pretexting** — Fabricated scenarios\n• **Baiting** — USB drops, fake downloads\n\n**Defense:**\n• Verify identity via known channels (call back on official numbers)\n• Never provide sensitive info under pressure\n• Security awareness training for all employees\n• Implement verification callbacks for wire transfers",
  },
  {
    patterns: ["wifi", "wireless", "public wifi", "hotspot", "wpa"],
    reply:
      "📶 **WiFi Security**\n\n**At home:**\n• Use WPA3 (or WPA2-AES minimum)\n• Change default router credentials\n• Enable guest network for IoT devices\n\n**Public WiFi:**\n• Assume all traffic is monitored\n• Always use VPN\n• Avoid banking or sensitive accounts\n• Watch for evil twin attacks (identical SSID)\n• Use your phone's hotspot instead",
  },
  {
    patterns: [
      "osint",
      "open source intelligence",
      "reconnaissance",
      "recon",
      "footprint",
    ],
    reply:
      "🔍 **OSINT Techniques**\n\n**Tools:**\n• **Maltego** — Visual link analysis\n• **theHarvester** — Email/domain recon\n• **Shodan** — Internet-exposed devices\n• **Recon-ng** — Web reconnaissance framework\n• **SpiderFoot** — Automated OSINT\n\n**Information sources:** WHOIS, LinkedIn, GitHub (leaked keys!), Pastebin, Google Dorks\n\n**For defense:** Search your organization's name regularly on all these platforms.",
  },
  {
    patterns: ["hello", "hi", "hey", "help", "greet", "start"],
    reply:
      "👋 Hi! I'm CyberAI, your cybersecurity assistant. I can help with:\n\n• **Phishing detection** — Is this email real?\n• **Account security** — How to stay protected\n• **Malware analysis** — What to do if infected\n• **Certifications** — Career roadmap\n• **Incident response** — What to do when attacked\n\nAdd your Gemini API key in ⚙️ settings for full AI-powered responses!",
  },
];

const QUICK_CHIPS = [
  "Is this email phishing?",
  "How to secure my account?",
  "What is malware?",
  "Password best practices",
  "Enable 2FA guide",
];

function getLocalReply(msg: string): string {
  const lower = msg.toLowerCase();
  for (const r of localResponses) {
    if (r.patterns.some((p) => lower.includes(p))) return r.reply;
  }
  return "🤖 I'm CyberAI, your cybersecurity assistant! I can help with:\n\n• **Threat Analysis** — Phishing, malware, suspicious links\n• **Account Security** — Passwords, 2FA, breach response\n• **Network Security** — VPN, firewall, WiFi safety\n• **Learning** — Certs, CTFs, career guidance\n• **Incident Response** — What to do when attacked\n\nTry asking: 'How do I secure my account?' or 'What is phishing?'\n💡 Add your Gemini API key in settings for full AI-powered responses!";
}

async function callGemini(apiKey: string, message: string): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
  const body = {
    contents: [
      {
        parts: [
          {
            text: `${SYSTEM_PROMPT}\n\nUser: ${message}`,
          },
        ],
      },
    ],
  };
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    if (res.status === 429)
      throw new Error(
        "Rate limit reached. Please wait a moment and try again.",
      );
    throw new Error(`Gemini API error: ${res.status}`);
  }
  const data = await res.json();
  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response received."
  );
}

let _msgId = 1;

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [geminiKey, setGeminiKey] = useState(
    () => localStorage.getItem("gemini_api_key") ?? "",
  );
  const [vtKey, setVtKey] = useState(
    () => localStorage.getItem("virustotal_api_key") ?? "",
  );
  const [abuseKey, setAbuseKey] = useState(
    () => localStorage.getItem("abuseipdb_api_key") ?? "",
  );
  const [messages, setMessages] = useState<Message[]>([
    {
      id: _msgId++,
      role: "bot",
      text: "👋 Hi! I'm CyberAI, your expert cybersecurity assistant. Ask me anything about threats, security best practices, or how to protect yourself online!\n\n💡 Add your Gemini API key in ⚙️ settings for full AI-powered responses.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional scroll trigger
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, typing]);

  const saveKeys = () => {
    localStorage.setItem("gemini_api_key", geminiKey);
    localStorage.setItem("virustotal_api_key", vtKey);
    localStorage.setItem("abuseipdb_api_key", abuseKey);
    setShowSettings(false);
  };

  const hasGeminiKey = !!localStorage.getItem("gemini_api_key");

  const send = async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg) return;
    setInput("");
    setMessages((prev) => [...prev, { id: _msgId++, role: "user", text: msg }]);
    setTyping(true);

    const storedKey = localStorage.getItem("gemini_api_key");
    let reply: string;
    if (storedKey) {
      try {
        reply = await callGemini(storedKey, msg);
      } catch (err) {
        reply = `⚠️ AI Error: ${err instanceof Error ? err.message : "Unknown error"}\n\nFalling back to local knowledge base...\n\n${getLocalReply(msg)}`;
      }
    } else {
      await new Promise((r) => setTimeout(r, 700 + Math.random() * 500));
      reply = getLocalReply(msg);
    }

    setTyping(false);
    setMessages((prev) => [
      ...prev,
      { id: _msgId++, role: "bot", text: reply },
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            data-ocid="chatbot.panel"
            className="absolute bottom-16 right-0 rounded-2xl overflow-hidden flex flex-col shadow-neon-purple"
            style={{
              background: "oklch(0.12 0.02 250)",
              border: "1px solid oklch(0.55 0.18 295 / 0.3)",
              height: "520px",
              width: "clamp(320px, 90vw, 420px)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3 border-b border-border/50"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.15 210 / 0.1), oklch(0.55 0.18 295 / 0.1))",
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.78 0.15 210), oklch(0.55 0.18 295))",
                  }}
                >
                  <Bot
                    className="w-4 h-4"
                    style={{ color: "oklch(0.10 0.02 250)" }}
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">
                    CyberAI Assistant
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.65 0.16 160)" }}
                  >
                    ● Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* AI Mode badge */}
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={
                    hasGeminiKey
                      ? {
                          background: "oklch(0.65 0.16 160 / 0.15)",
                          color: "oklch(0.65 0.16 160)",
                          border: "1px solid oklch(0.65 0.16 160 / 0.3)",
                        }
                      : {
                          background: "oklch(0.75 0.18 55 / 0.15)",
                          color: "oklch(0.75 0.18 55)",
                          border: "1px solid oklch(0.75 0.18 55 / 0.3)",
                        }
                  }
                >
                  {hasGeminiKey ? "AI Powered" : "Demo Mode"}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSettings((s) => !s)}
                  data-ocid="chatbot.open_modal_button"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  title="API Key Settings"
                >
                  <Settings className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  data-ocid="chatbot.close_button"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Settings panel */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  data-ocid="chatbot.dialog"
                  className="overflow-hidden"
                  style={{
                    background: "oklch(0.10 0.02 250)",
                    borderBottom: "1px solid oklch(0.55 0.18 295 / 0.2)",
                  }}
                >
                  <div className="p-4 space-y-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Key
                        className="w-3.5 h-3.5"
                        style={{ color: "oklch(0.78 0.15 210)" }}
                      />
                      <p
                        className="text-xs font-semibold"
                        style={{ color: "oklch(0.78 0.15 210)" }}
                      >
                        API Key Configuration
                      </p>
                    </div>
                    <div>
                      <label
                        htmlFor="gemini-key"
                        className="text-xs text-muted-foreground block mb-1"
                      >
                        Gemini API Key (AI Responses)
                      </label>
                      <Input
                        id="gemini-key"
                        data-ocid="chatbot.input"
                        type="password"
                        value={geminiKey}
                        onChange={(e) => setGeminiKey(e.target.value)}
                        placeholder="AIza..."
                        className="bg-input border-border text-xs h-8"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vt-key"
                        className="text-xs text-muted-foreground block mb-1"
                      >
                        VirusTotal API Key (Link/Malware scan)
                      </label>
                      <Input
                        id="vt-key"
                        type="password"
                        value={vtKey}
                        onChange={(e) => setVtKey(e.target.value)}
                        placeholder="Your VirusTotal key..."
                        className="bg-input border-border text-xs h-8"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="abuse-key"
                        className="text-xs text-muted-foreground block mb-1"
                      >
                        AbuseIPDB API Key (IP Reputation)
                      </label>
                      <Input
                        id="abuse-key"
                        type="password"
                        value={abuseKey}
                        onChange={(e) => setAbuseKey(e.target.value)}
                        placeholder="Your AbuseIPDB key..."
                        className="bg-input border-border text-xs h-8"
                      />
                    </div>
                    <Button
                      data-ocid="chatbot.save_button"
                      onClick={saveKeys}
                      size="sm"
                      className="cyber-btn w-full h-8 text-xs flex items-center gap-1.5"
                    >
                      <Save className="w-3 h-3" /> Save Keys
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      🔒 Keys stored locally in your browser only
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 1 && !typing && (
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => send(chip)}
                      className="text-xs px-2.5 py-1 rounded-full transition-all hover:opacity-90"
                      style={{
                        background: "oklch(0.78 0.15 210 / 0.1)",
                        color: "oklch(0.78 0.15 210)",
                        border: "1px solid oklch(0.78 0.15 210 / 0.25)",
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  {m.role === "bot" && (
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: "oklch(0.55 0.18 295 / 0.2)",
                        color: "oklch(0.55 0.18 295)",
                      }}
                    >
                      <Bot className="w-3 h-3" />
                    </div>
                  )}
                  <div
                    className="max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed whitespace-pre-line"
                    style={
                      m.role === "user"
                        ? {
                            background:
                              "linear-gradient(135deg, oklch(0.78 0.15 210), oklch(0.55 0.18 295))",
                            color: "oklch(0.10 0.02 250)",
                          }
                        : {
                            background: "oklch(0.18 0.025 250)",
                            color: "oklch(0.92 0.01 240)",
                          }
                    }
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex gap-2">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{
                      background: "oklch(0.55 0.18 295 / 0.2)",
                      color: "oklch(0.55 0.18 295)",
                    }}
                  >
                    <Bot className="w-3 h-3" />
                  </div>
                  <div
                    className="rounded-2xl px-3 py-2"
                    style={{ background: "oklch(0.18 0.025 250)" }}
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
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-border/50 flex gap-2">
              <Input
                data-ocid="chatbot.search_input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about cybersecurity..."
                className="flex-1 bg-input border-border text-sm h-9"
              />
              <Button
                data-ocid="chatbot.primary_button"
                onClick={() => send()}
                disabled={!input.trim() || typing}
                size="sm"
                className="cyber-btn px-3 h-9"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        data-ocid="chatbot.open_modal_button"
        className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-neon-purple animate-pulse-glow"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.78 0.15 210), oklch(0.55 0.18 295))",
        }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X
                className="w-6 h-6"
                style={{ color: "oklch(0.10 0.02 250)" }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="bot"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <Shield
                className="w-6 h-6"
                style={{ color: "oklch(0.10 0.02 250)" }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
