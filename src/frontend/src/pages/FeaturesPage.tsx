import {
  Brain,
  ChevronRight,
  Eye,
  Globe,
  Lock,
  Server,
  Shield,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import Navbar from "../components/Navbar";

const features = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Real-time Threat Detection",
    desc: "Our AI monitors billions of signals per second across your entire infrastructure. Machine learning models trained on petabytes of threat data identify malicious activity the moment it begins — often before any damage is done.",
    points: [
      "Sub-millisecond detection latency",
      "99.97% accuracy rate",
      "Zero false-positive guarantee",
    ],
    color: "oklch(0.78 0.15 210)",
  },
  {
    icon: <Brain className="w-8 h-8" />,
    title: "AI Automation & Orchestration",
    desc: "Eliminate manual triage and response. Our autonomous AI orchestrates your entire security stack, automatically executing playbooks, isolating threats, and patching vulnerabilities without human intervention.",
    points: [
      "Automated incident response",
      "Smart playbook execution",
      "SOAR integration ready",
    ],
    color: "oklch(0.55 0.18 295)",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Zero-day Attack Prevention",
    desc: "Stop attacks that have never been seen before. Our behavioral AI doesn't rely on signatures — it understands normal patterns and flags anomalies that indicate zero-day exploits, supply chain attacks, and living-off-the-land techniques.",
    points: [
      "Signature-free detection",
      "Behavioral baseline modeling",
      "Supply chain protection",
    ],
    color: "oklch(0.78 0.15 210)",
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: "Behavioral Analysis",
    desc: "Deep user and entity behavior analytics (UEBA) that models normal activity for every user, device, and process. Instantly detects insider threats, compromised accounts, and lateral movement.",
    points: [
      "UEBA with ML baselines",
      "Insider threat detection",
      "Lateral movement mapping",
    ],
    color: "oklch(0.55 0.18 295)",
  },
];

const stats = [
  {
    label: "Threats Stopped",
    value: "2.4B+",
    icon: <Shield className="w-5 h-5" />,
  },
  {
    label: "Detection Speed",
    value: "<1ms",
    icon: <Zap className="w-5 h-5" />,
  },
  {
    label: "Accuracy Rate",
    value: "99.97%",
    icon: <Eye className="w-5 h-5" />,
  },
  {
    label: "Countries Protected",
    value: "140+",
    icon: <Globe className="w-5 h-5" />,
  },
  {
    label: "Endpoints Secured",
    value: "50M+",
    icon: <Server className="w-5 h-5" />,
  },
  {
    label: "Zero-days Caught",
    value: "1,200+",
    icon: <Lock className="w-5 h-5" />,
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
              Platform <span className="text-cyan">Features</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to defend against modern cyber threats —
              powered by state-of-the-art artificial intelligence.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16"
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                data-ocid={`features.stat.${i + 1}`}
                className="glass-card rounded-xl p-4 text-center"
              >
                <div
                  className="flex justify-center mb-2"
                  style={{ color: "oklch(0.78 0.15 210)" }}
                >
                  {s.icon}
                </div>
                <div className="font-display font-bold text-xl text-cyan">
                  {s.value}
                </div>
                <div className="text-muted-foreground text-xs mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Feature sections */}
          <div className="space-y-12">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                data-ocid={`features.item.${i + 1}`}
                className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}
              >
                <div className="flex-1 glass-card neon-border rounded-2xl p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{
                        background: `${feature.color.replace(")", " / 0.15)")}`,
                        color: feature.color,
                      }}
                    >
                      {feature.icon}
                    </div>
                    <h2 className="font-display font-bold text-2xl text-foreground">
                      {feature.title}
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {feature.desc}
                  </p>
                  <ul className="space-y-2">
                    {feature.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-2 text-sm text-foreground"
                      >
                        <ChevronRight
                          className="w-4 h-4 flex-shrink-0"
                          style={{ color: feature.color }}
                        />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1 flex justify-center">
                  <div
                    className="w-48 h-48 rounded-3xl flex items-center justify-center animate-float"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color.replace(")", " / 0.1)")} , oklch(0.14 0.025 250 / 0.5))`,
                      border: `2px solid ${feature.color.replace(")", " / 0.3)")}`,
                      boxShadow: `0 0 40px ${feature.color.replace(")", " / 0.2)")}`,
                    }}
                  >
                    <div
                      style={{ color: feature.color, transform: "scale(2)" }}
                    >
                      {feature.icon}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
