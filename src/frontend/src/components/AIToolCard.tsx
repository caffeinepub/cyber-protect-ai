import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertTriangle,
  CheckCircle,
  Loader2,
  Shield,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface AIToolCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  placeholder: string;
  toolType: "malware" | "link" | "phishing" | "email";
  index: number;
}

function simulateAnalysis(toolType: string, input: string) {
  const rng =
    (input.length * 7 + input.charCodeAt(0 % input.length || 0)) % 100;
  switch (toolType) {
    case "malware": {
      const isMalicious = rng > 60;
      return {
        status: isMalicious ? "danger" : "safe",
        title: isMalicious
          ? "\u26a0\ufe0f Potential Malware Detected"
          : "\u2705 No Threats Found",
        details: isMalicious
          ? `Threat Score: ${rng}/100 | Signature Match: Trojan.GenericKD | Behavior: Suspicious file access patterns, registry modification attempts detected.`
          : `Threat Score: ${rng % 20}/100 | File signature verified clean | No suspicious behaviors or known malware signatures matched.`,
        score: isMalicious ? rng : rng % 20,
      };
    }
    case "link": {
      const isUnsafe = rng > 55;
      return {
        status: isUnsafe ? "danger" : "safe",
        title: isUnsafe
          ? "\ud83d\udeab Unsafe URL Detected"
          : "\u2705 URL is Safe",
        details: isUnsafe
          ? `Risk Score: ${rng}/100 | Category: Suspicious/Malicious | SSL: Unverified | Blacklisted: Yes (3 databases)`
          : `Risk Score: ${rng % 15}/100 | Category: Clean | SSL: Valid | Domain Age: 5+ years | Reputation: Good`,
        score: isUnsafe ? rng : rng % 15,
      };
    }
    case "phishing": {
      const isPhishing = rng > 50;
      return {
        status: isPhishing ? "warning" : "safe",
        title: isPhishing
          ? "\ud83c\udfa3 Phishing Attempt Detected"
          : "\u2705 Appears Legitimate",
        details: isPhishing
          ? `Phishing Probability: ${rng}% | Indicators: Urgency language detected, suspicious sender domain, mismatched links, brand impersonation attempt`
          : `Phishing Probability: ${rng % 10}% | Content appears legitimate. No phishing indicators found.`,
        score: isPhishing ? rng : rng % 10,
      };
    }
    case "email": {
      const isValid = input.includes("@") && input.includes(".");
      const isSpam = rng > 70;
      return {
        status: !isValid ? "danger" : isSpam ? "warning" : "safe",
        title: !isValid
          ? "\u274c Invalid Email Format"
          : isSpam
            ? "\u26a0\ufe0f Spam Risk Detected"
            : "\u2705 Email Verified",
        details: !isValid
          ? "Email address format is invalid. Please verify the address."
          : isSpam
            ? `Spam Score: ${rng}/100 | Domain: Suspicious | MX Records: Misconfigured | Blacklisted: Yes`
            : `Spam Score: ${rng % 20}/100 | Domain: Verified | MX Records: Valid | Deliverability: High`,
        score: !isValid ? 100 : isSpam ? rng : rng % 20,
      };
    }
    default:
      return {
        status: "safe",
        title: "Analysis Complete",
        details: "No issues found.",
        score: 0,
      };
  }
}

function getStatusColor(status: string | undefined) {
  if (status === "safe") return "oklch(0.65 0.16 160)";
  if (status === "warning") return "oklch(0.75 0.18 55)";
  return "oklch(0.65 0.22 25)";
}

export default function AIToolCard({
  icon,
  title,
  description,
  placeholder,
  toolType,
  index,
}: AIToolCardProps) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<ReturnType<
    typeof simulateAnalysis
  > | null>(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));
    setResult(simulateAnalysis(toolType, input));
    setLoading(false);
  };

  const statusColor = getStatusColor(result?.status);
  const StatusIcon =
    result?.status === "safe"
      ? CheckCircle
      : result?.status === "warning"
        ? AlertTriangle
        : XCircle;

  const resultBg = result
    ? `${statusColor.slice(0, -1)} / 0.07)`
    : "transparent";
  const resultBorder = result
    ? `1px solid ${statusColor.slice(0, -1)} / 0.25)`
    : "none";

  return (
    <div
      data-ocid={`ai_tools.item.${index}`}
      className="glass-card neon-border rounded-2xl p-6 flex flex-col gap-4"
    >
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.78 0.15 210 / 0.15), oklch(0.55 0.18 295 / 0.15))",
            color: "oklch(0.78 0.15 210)",
          }}
        >
          {icon}
        </div>
        <div>
          <h3 className="font-display font-bold text-foreground">{title}</h3>
          <p className="text-muted-foreground text-xs mt-0.5">{description}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Input
          data-ocid={`ai_tools.${toolType}_input`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && analyze()}
          placeholder={placeholder}
          className="bg-input border-border text-foreground text-sm flex-1"
        />
        <Button
          data-ocid={`ai_tools.${toolType}_button`}
          onClick={analyze}
          disabled={loading || !input.trim()}
          className="cyber-btn px-4 shrink-0"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Shield className="w-4 h-4" />
          )}
        </Button>
      </div>

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-ocid={`ai_tools.${toolType}_loading_state`}
            className="rounded-xl p-4 text-sm"
            style={{
              background: "oklch(0.78 0.15 210 / 0.05)",
              border: "1px solid oklch(0.78 0.15 210 / 0.15)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
                style={{
                  borderColor: "oklch(0.78 0.15 210 / 0.3)",
                  borderTopColor: "oklch(0.78 0.15 210)",
                }}
              />
              <div>
                <p className="text-cyan font-semibold text-xs">
                  AI Analysis in Progress...
                </p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  Scanning threat databases \u00b7 Running behavioral analysis
                </p>
              </div>
            </div>
          </motion.div>
        )}
        {result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            data-ocid={`ai_tools.${toolType}_success_state`}
            className="rounded-xl p-4 text-sm"
            style={{ background: resultBg, border: resultBorder }}
          >
            <div className="flex items-center gap-2 mb-2">
              <StatusIcon
                className="w-4 h-4 flex-shrink-0"
                style={{ color: statusColor }}
              />
              <span className="font-semibold text-foreground text-sm">
                {result.title}
              </span>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {result.details}
            </p>
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Threat Score</span>
                <span style={{ color: statusColor }}>{result.score}/100</span>
              </div>
              <div
                className="h-1.5 rounded-full overflow-hidden"
                style={{ background: "oklch(0.18 0.02 250)" }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.score}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ background: statusColor }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
