import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Eye,
  Lock,
  Shield,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import Navbar from "../components/Navbar";

const trendingTools = [
  {
    name: "CrowdStrike Falcon",
    category: "Endpoint",
    rating: 4.9,
    desc: "AI-native endpoint protection with real-time threat hunting and automated response.",
    badge: "\ud83d\udd25 Hot",
  },
  {
    name: "Darktrace",
    category: "Network",
    rating: 4.8,
    desc: "Self-learning AI that detects and responds to cyber threats across the entire enterprise.",
    badge: "\u26a1 Trending",
  },
  {
    name: "Microsoft Sentinel",
    category: "Cloud",
    rating: 4.7,
    desc: "Cloud-native SIEM and SOAR with intelligent security analytics and threat intelligence.",
    badge: "\ud83c\udf1f Popular",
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
    desc: "360\u00b0 coverage across endpoints, network, cloud, and applications.",
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "Auto Response",
    desc: "Automated playbooks isolate and neutralize threats in milliseconds.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-screen flex items-center justify-center cyber-grid overflow-hidden pt-16">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
              style={{ background: "oklch(0.78 0.15 210 / 0.05)" }}
            />
            <div
              className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full blur-3xl"
              style={{ background: "oklch(0.55 0.18 295 / 0.06)" }}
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
                  background: "oklch(0.78 0.15 210 / 0.1)",
                  borderColor: "oklch(0.78 0.15 210 / 0.3)",
                  color: "oklch(0.78 0.15 210)",
                }}
              >
                \ud83d\udee1\ufe0f AI-Powered Protection \u00b7 Next Generation
              </Badge>
              <h1 className="font-display font-bold text-5xl md:text-7xl text-foreground mb-6 leading-tight">
                Next-Gen AI{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.78 0.15 210), oklch(0.55 0.18 295))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Cybersecurity
                </span>
                <br />
                Platform
              </h1>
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
                    className="px-8 h-12 text-base border-border hover:border-[oklch(0.78_0.15_210)] hover:text-cyan gap-2"
                  >
                    Start Free <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-16 flex justify-center gap-12 flex-wrap"
            >
              {[
                ["500+", "Threats Blocked Daily"],
                ["99.9%", "Detection Accuracy"],
                ["< 1ms", "Response Time"],
              ].map(([val, label]) => (
                <div key={label} className="text-center">
                  <div className="font-display font-bold text-3xl text-cyan">
                    {val}
                  </div>
                  <div className="text-muted-foreground text-sm mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Trending Tools */}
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
                  style={{ color: "oklch(0.78 0.15 210)" }}
                />
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "oklch(0.78 0.15 210)" }}
                >
                  Trending Now
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
                Top AI Security Tools
              </h2>
              <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
                Most-used tools by security professionals worldwide this month.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {trendingTools.map((tool, i) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  data-ocid={`trending.item.${i + 1}`}
                  className="glass-card neon-border rounded-2xl p-6 hover:shadow-neon-cyan transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: "oklch(0.78 0.15 210 / 0.1)",
                        color: "oklch(0.78 0.15 210)",
                      }}
                    >
                      {tool.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-cyan transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {tool.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((j) => (
                        <Star
                          key={j}
                          className="w-4 h-4"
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
                    <Link to="/tools">
                      <button
                        type="button"
                        className="text-xs font-semibold gap-1 flex items-center"
                        style={{ color: "oklch(0.78 0.15 210)" }}
                      >
                        Details <ArrowRight className="w-3 h-3" />
                      </button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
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
                  className="glass-card rounded-xl p-6 text-center hover:neon-border transition-all duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.78 0.15 210 / 0.15), oklch(0.55 0.18 295 / 0.15))",
                        color: "oklch(0.78 0.15 210)",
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
          \u00a9 {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan transition-colors"
          >
            Built with \u2764\ufe0f using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
