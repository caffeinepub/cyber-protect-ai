import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, Shield, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
}

const responses: Array<{ patterns: string[]; reply: string }> = [
  {
    patterns: ["beginner", "start", "new", "easy", "first"],
    reply:
      "For beginners, I recommend CrowdStrike Falcon - it has an intuitive UI, automated responses, and excellent documentation. SentinelOne is also beginner-friendly with its AI doing most of the heavy lifting.",
  },
  {
    patterns: ["cloud", "aws", "azure", "gcp", "saas"],
    reply:
      "For cloud security, Microsoft Sentinel (native Azure SIEM), Google Threat Intelligence, and Palo Alto Cortex XDR are your best options. They all have deep cloud integrations and multi-cloud support.",
  },
  {
    patterns: ["network", "firewall", "traffic", "intrusion"],
    reply:
      "For network threat detection, Darktrace is the gold standard - its self-learning AI builds a model of your network and detects anomalies in real time. No rule configuration needed.",
  },
  {
    patterns: ["endpoint", "laptop", "device", "computer", "workstation"],
    reply:
      "Top endpoint protection tools: CrowdStrike Falcon (#1 rated), SentinelOne, and Palo Alto Cortex XDR. All three offer EDR/XDR capabilities with automated response.",
  },
  {
    patterns: ["application", "code", "devops", "software", "supply chain"],
    reply:
      "For application security, Cycode is specialized in ASPM and software supply chain security. It integrates directly into your CI/CD pipeline and monitors every stage.",
  },
  {
    patterns: ["malware", "virus", "ransomware", "trojan"],
    reply:
      "For malware protection, use our Malware Detection tool (free) for quick scans. For enterprise-grade defense, CrowdStrike Falcon and SentinelOne offer real-time malware prevention with AI.",
  },
  {
    patterns: ["phishing", "email", "spam", "scam"],
    reply:
      "For phishing protection, try our free Phishing Checker and Email Checker tools! Enterprise solutions include Microsoft Sentinel (email threat intelligence) and Google Threat Intelligence.",
  },
  {
    patterns: ["price", "cost", "free", "pricing", "plan"],
    reply:
      "Most enterprise tools offer free trials: CrowdStrike Falcon (15-day free trial), Darktrace (30-day POC), Microsoft Sentinel (pay-per-use). Our AI tools are completely free to use!",
  },
  {
    patterns: ["best", "top", "recommend", "suggest"],
    reply:
      "Our top recommendations:\n1. CrowdStrike Falcon - Best overall (4.9 stars)\n2. Darktrace - Best AI/network (4.8 stars)\n3. Microsoft Sentinel - Best cloud SIEM (4.7 stars)\n4. Our free AI tools for quick checks!",
  },
  {
    patterns: ["hello", "hi", "hey", "help", "greet"],
    reply:
      "\ud83d\udc4b Welcome to Cyber Protect AI! I can help you find the right security tool, explain features, or answer cybersecurity questions. Try asking:\n- Best tool for beginners?\n- Which tool for cloud security?\n- How to stop phishing attacks?",
  },
];

function getReply(msg: string): string {
  const lower = msg.toLowerCase();
  for (const r of responses) {
    if (r.patterns.some((p) => lower.includes(p))) return r.reply;
  }
  return "I'm your Cyber Protect AI assistant! Ask me about specific tools, security threats, or which solution fits your needs. For example: 'Best tool for cloud security?' or 'How to detect malware?'";
}
let _msgId = 1;

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: _msgId++,
      role: "bot",
      text: "\ud83d\udc4b Hi! I'm your AI security advisor. Ask me anything about cybersecurity tools or threats!",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional scroll trigger
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, typing]);

  const send = async () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages((prev) => [...prev, { id: _msgId++, role: "user", text }]);
    setTyping(true);
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));
    setTyping(false);
    setMessages((prev) => [
      ...prev,
      { id: _msgId++, role: "bot", text: getReply(text) },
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
            className="absolute bottom-16 right-0 w-80 sm:w-96 rounded-2xl overflow-hidden flex flex-col shadow-neon-purple"
            style={{
              background: "oklch(0.12 0.02 250)",
              border: "1px solid oklch(0.55 0.18 295 / 0.3)",
              height: "460px",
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

              <button
                type="button"
                onClick={() => setOpen(false)}
                data-ocid="chatbot.close_button"
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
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
                onClick={send}
                disabled={!input.trim()}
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
