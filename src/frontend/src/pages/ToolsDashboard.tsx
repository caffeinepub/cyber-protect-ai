import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertTriangle,
  Bug,
  ExternalLink,
  Filter,
  Globe,
  Link2,
  Mail,
  Search,
  Shield,
  SortAsc,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import AIToolCard from "../components/AIToolCard";
import Navbar from "../components/Navbar";

const tools = [
  {
    id: 1,
    name: "CrowdStrike Falcon",
    category: "Endpoint",
    rating: 4.9,
    desc: "AI-native endpoint protection platform with real-time threat hunting, device control, and automated response capabilities.",
    tag: "Top Rated",
    url: "https://www.crowdstrike.com/products/endpoint-security/falcon-platform/",
  },
  {
    id: 2,
    name: "SentinelOne",
    category: "Endpoint",
    rating: 4.8,
    desc: "Autonomous AI-powered cybersecurity platform that prevents, detects, and responds to attacks across all surfaces.",
    tag: "New",
    url: "https://www.sentinelone.com/",
  },
  {
    id: 3,
    name: "Darktrace",
    category: "Network",
    rating: 4.8,
    desc: "Enterprise-grade self-learning AI that detects and autonomously responds to novel cyber-attacks in real time.",
    tag: "Top Rated",
    url: "https://darktrace.com/",
  },
  {
    id: 4,
    name: "Microsoft Sentinel",
    category: "Cloud",
    rating: 4.7,
    desc: "Cloud-native SIEM and SOAR with intelligent security analytics, powered by Microsoft's threat intelligence.",
    tag: "Popular",
    url: "https://azure.microsoft.com/en-us/products/microsoft-sentinel/",
  },
  {
    id: 5,
    name: "Google Threat Intelligence",
    category: "Cloud",
    rating: 4.6,
    desc: "Comprehensive threat intelligence combining Google's visibility with Mandiant expertise and VirusTotal insights.",
    tag: "New",
    url: "https://cloud.google.com/security/products/threat-intelligence",
  },
  {
    id: 6,
    name: "Cycode",
    category: "Application",
    rating: 4.5,
    desc: "End-to-end Application Security Posture Management (ASPM) protecting the entire software supply chain.",
    tag: "Rising",
    url: "https://cycode.com/",
  },
  {
    id: 7,
    name: "Palo Alto Cortex XDR",
    category: "Endpoint",
    rating: 4.9,
    desc: "Extended detection and response platform that natively integrates network, endpoint, and cloud data.",
    tag: "Top Rated",
    url: "https://www.paloaltonetworks.com/cortex/cortex-xdr",
  },
];

const categories = ["All", "Endpoint", "Network", "Cloud", "Application"];
const sortOptions = ["Top Rated", "New"];

const aiTools = [
  {
    icon: <Bug className="w-5 h-5" />,
    title: "Malware Detection",
    description:
      "Enter a filename or hash to scan for malware signatures and behavioral threats",
    placeholder: "e.g. suspicious_file.exe or MD5 hash...",
    toolType: "malware" as const,
  },
  {
    icon: <Link2 className="w-5 h-5" />,
    title: "AI Link Security Checker",
    description:
      "Analyze any URL for malicious content, phishing, and reputation score",
    placeholder: "https://example.com",
    toolType: "link" as const,
  },
  {
    icon: <AlertTriangle className="w-5 h-5" />,
    title: "Phishing Checker",
    description: "Detect phishing attempts in email text or suspicious links",
    placeholder: "Paste email text or URL...",
    toolType: "phishing" as const,
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Email Checker",
    description: "Verify email validity, spam risk, and domain reputation",
    placeholder: "user@domain.com",
    toolType: "email" as const,
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: "IP Reputation Check",
    description:
      "Check any IP address for abuse reports, threat score, and geolocation via AbuseIPDB",
    placeholder: "e.g. 192.168.1.1 or 8.8.8.8",
    toolType: "ip" as const,
  },
];

export default function ToolsDashboard() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Top Rated");

  const filtered = useMemo(() => {
    let result = tools.filter((t) => {
      const matchSearch =
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.desc.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "All" || t.category === category;
      return matchSearch && matchCat;
    });
    if (sort === "Top Rated")
      result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [search, category, sort]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <h1 className="font-display font-bold text-4xl text-foreground mb-2">
              Security <span className="text-cyan">Tools</span> Dashboard
            </h1>
            <p className="text-muted-foreground">
              Explore the world's most powerful AI cybersecurity tools.
            </p>
          </motion.div>

          {/* AI Tools Section */}
          <section className="mb-14">
            <div className="flex items-center gap-2 mb-6">
              <Shield
                className="w-5 h-5"
                style={{ color: "oklch(0.78 0.15 210)" }}
              />
              <h2 className="font-display font-bold text-2xl text-foreground">
                Interactive <span className="text-cyan">AI</span> Security Tools
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {aiTools.map((tool, i) => (
                <AIToolCard key={tool.toolType} {...tool} index={i + 1} />
              ))}
            </div>
          </section>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                data-ocid="tools.search_input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tools..."
                className="pl-10 bg-input border-border"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-muted-foreground" />
                {categories.map((c) => (
                  <button
                    type="button"
                    key={c}
                    data-ocid="tools.filter.tab"
                    onClick={() => setCategory(c)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      category === c
                        ? "cyber-btn"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <SortAsc className="w-4 h-4 text-muted-foreground" />
                {sortOptions.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setSort(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      sort === s
                        ? "cyber-btn"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tool Cards */}
          {filtered.length === 0 ? (
            <div
              data-ocid="tools.empty_state"
              className="text-center py-20 text-muted-foreground"
            >
              <Shield className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-semibold">No tools found</p>
              <p className="text-sm">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((tool, i) => (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  data-ocid={`tools.item.${i + 1}`}
                  className="glass-card neon-border rounded-2xl p-6 hover:shadow-neon-cyan transition-all duration-300 group flex flex-col"
                >
                  <div className="flex items-start justify-between mb-3">
                    <Badge
                      className="text-xs"
                      style={{
                        background: "oklch(0.78 0.15 210 / 0.1)",
                        color: "oklch(0.78 0.15 210)",
                        borderColor: "oklch(0.78 0.15 210 / 0.2)",
                      }}
                    >
                      {tool.category}
                    </Badge>
                    {tool.tag && (
                      <span className="text-xs text-muted-foreground">
                        {tool.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-cyan transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                    {tool.desc}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((j) => (
                        <Star
                          key={j}
                          className="w-3.5 h-3.5"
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
                    <Button
                      data-ocid={`tools.item_detail_button.${i + 1}`}
                      size="sm"
                      className="cyber-btn text-xs px-4 h-8 flex items-center gap-1.5"
                      onClick={() =>
                        window.open(tool.url, "_blank", "noopener,noreferrer")
                      }
                    >
                      <ExternalLink className="w-3 h-3" />
                      Visit
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
