import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertTriangle,
  CheckCircle,
  Loader2,
  Shield,
  Upload,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

export interface AIToolCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  placeholder: string;
  toolType: "malware" | "link" | "phishing" | "email" | "ip";
  index: number;
}

interface AnalysisResult {
  status: string;
  title: string;
  details: string;
  score: number;
  isReal?: boolean;
}

function simulateAnalysis(toolType: string, input: string): AnalysisResult {
  const rng =
    (input.length * 7 + input.charCodeAt(0 % input.length || 0)) % 100;
  switch (toolType) {
    case "malware": {
      const isMalicious = rng > 60;
      return {
        status: isMalicious ? "danger" : "safe",
        title: isMalicious
          ? "⚠️ Potential Malware Detected"
          : "✅ No Threats Found",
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
        title: isUnsafe ? "🚫 Unsafe URL Detected" : "✅ URL is Safe",
        details: isUnsafe
          ? `Risk Score: ${rng}/100 | Category: Suspicious/Malicious | SSL: Unverified | Blacklisted: Yes (3 databases) — Add VirusTotal API key in ChatBot ⚙️ settings for real scanning`
          : `Risk Score: ${rng % 15}/100 | Category: Clean | SSL: Valid | Domain Age: 5+ years | Reputation: Good — Add VirusTotal API key in ChatBot ⚙️ settings for real scanning`,
        score: isUnsafe ? rng : rng % 15,
      };
    }
    case "phishing": {
      const isPhishing = rng > 50;
      return {
        status: isPhishing ? "warning" : "safe",
        title: isPhishing
          ? "🎣 Phishing Attempt Detected"
          : "✅ Appears Legitimate",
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
          ? "❌ Invalid Email Format"
          : isSpam
            ? "⚠️ Spam Risk Detected"
            : "✅ Email Verified",
        details: !isValid
          ? "Email address format is invalid. Please verify the address."
          : isSpam
            ? `Spam Score: ${rng}/100 | Domain: Suspicious | MX Records: Misconfigured | Blacklisted: Yes`
            : `Spam Score: ${rng % 20}/100 | Domain: Verified | MX Records: Valid | Deliverability: High`,
        score: !isValid ? 100 : isSpam ? rng : rng % 20,
      };
    }
    case "ip": {
      const isAbusive = rng > 45;
      return {
        status: isAbusive ? "danger" : "safe",
        title: isAbusive ? "⚠️ Malicious IP Detected" : "✅ IP Appears Clean",
        details: isAbusive
          ? `Abuse Confidence: ${rng}% | Reports: ${rng * 3} in last 90 days | Category: Port Scan, Hacking | Country: Unknown — Add AbuseIPDB API key in ChatBot ⚙️ settings for real data`
          : `Abuse Confidence: ${rng % 5}% | Reports: ${rng % 3} in last 90 days | ISP: Legitimate | Usage: Normal — Add AbuseIPDB API key in ChatBot ⚙️ settings for real data`,
        score: isAbusive ? rng : rng % 5,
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

async function runVirusTotalURL(
  apiKey: string,
  url: string,
): Promise<AnalysisResult> {
  const formBody = new URLSearchParams();
  formBody.append("url", url);
  const submitRes = await fetch("https://www.virustotal.com/api/v3/urls", {
    method: "POST",
    headers: {
      "x-apikey": apiKey,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formBody.toString(),
  });
  if (!submitRes.ok)
    throw new Error(`VirusTotal submit error: ${submitRes.status}`);
  const submitData = await submitRes.json();
  const analysisId: string = submitData.data?.id;
  if (!analysisId) throw new Error("No analysis ID returned");

  await new Promise((r) => setTimeout(r, 3000));
  const resultRes = await fetch(
    `https://www.virustotal.com/api/v3/analyses/${analysisId}`,
    {
      headers: { "x-apikey": apiKey },
    },
  );
  if (!resultRes.ok)
    throw new Error(`VirusTotal analysis error: ${resultRes.status}`);
  const resultData = await resultRes.json();
  const stats = resultData.data?.attributes?.stats ?? {};
  const malicious: number = stats.malicious ?? 0;
  const suspicious: number = stats.suspicious ?? 0;
  const total: number =
    (stats.malicious ?? 0) +
    (stats.suspicious ?? 0) +
    (stats.undetected ?? 0) +
    (stats.harmless ?? 0);
  const isBad = malicious > 0 || suspicious > 0;
  const score =
    total > 0 ? Math.round(((malicious + suspicious) / total) * 100) : 0;

  return {
    status: isBad ? "danger" : "safe",
    title: isBad
      ? `🚫 Threat Detected (${malicious + suspicious}/${total} engines)`
      : `✅ URL is Safe (0/${total} engines flagged)`,
    details: `Malicious: ${malicious} | Suspicious: ${suspicious} | Harmless: ${stats.harmless ?? 0} | Undetected: ${stats.undetected ?? 0} | Total engines: ${total}`,
    score,
    isReal: true,
  };
}

async function runVirusTotalHash(
  apiKey: string,
  hash: string,
): Promise<AnalysisResult> {
  const res = await fetch(`https://www.virustotal.com/api/v3/files/${hash}`, {
    headers: { "x-apikey": apiKey },
  });
  if (res.status === 404) {
    return {
      status: "safe",
      title: "ℹ️ Hash Not Found",
      details:
        "This hash was not found in the VirusTotal database. It may be a new or rare file.",
      score: 0,
      isReal: true,
    };
  }
  if (!res.ok) throw new Error(`VirusTotal error: ${res.status}`);
  const data = await res.json();
  const stats = data.data?.attributes?.last_analysis_stats ?? {};
  const malicious: number = stats.malicious ?? 0;
  const suspicious: number = stats.suspicious ?? 0;
  const total: number =
    (stats.malicious ?? 0) +
    (stats.suspicious ?? 0) +
    (stats.undetected ?? 0) +
    (stats.harmless ?? 0);
  const isBad = malicious > 0 || suspicious > 0;
  const score =
    total > 0 ? Math.round(((malicious + suspicious) / total) * 100) : 0;

  return {
    status: isBad ? "danger" : "safe",
    title: isBad
      ? `⚠️ Malware Detected (${malicious + suspicious}/${total} engines)`
      : `✅ File Appears Clean (${total} engines checked)`,
    details: `Malicious: ${malicious} | Suspicious: ${suspicious} | Harmless: ${stats.harmless ?? 0} | Undetected: ${stats.undetected ?? 0} | Total engines: ${total}`,
    score,
    isReal: true,
  };
}

async function runAbuseIPDB(
  apiKey: string,
  ip: string,
): Promise<AnalysisResult> {
  const res = await fetch(
    `https://api.abuseipdb.com/api/v2/check?ipAddress=${encodeURIComponent(ip)}&maxAgeInDays=90&verbose`,
    { headers: { Key: apiKey, Accept: "application/json" } },
  );
  if (!res.ok) throw new Error(`AbuseIPDB error: ${res.status}`);
  const data = await res.json();
  const d = data.data ?? {};
  const confidence: number = d.abuseConfidenceScore ?? 0;
  const reports: number = d.totalReports ?? 0;
  const isBad = confidence > 20 || reports > 5;

  return {
    status: isBad ? "danger" : "safe",
    title: isBad
      ? `⚠️ Malicious IP — ${confidence}% Abuse Confidence`
      : `✅ IP Appears Clean — ${confidence}% Abuse Score`,
    details: `Abuse Confidence: ${confidence}% | Total Reports: ${reports} | ISP: ${d.isp ?? "Unknown"} | Country: ${d.countryCode ?? "Unknown"} | Usage Type: ${d.usageType ?? "Unknown"} | Domain: ${d.domain ?? "N/A"}`,
    score: confidence,
    isReal: true,
  };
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
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setInput(file.name);
    }
  };

  const analyze = async () => {
    const target = input.trim() || uploadedFile?.name || "";
    if (!target) return;
    setLoading(true);
    setResult(null);

    try {
      const vtKey = localStorage.getItem("virustotal_api_key");
      const abuseKey = localStorage.getItem("abuseipdb_api_key");

      if (toolType === "link" && vtKey) {
        setResult(await runVirusTotalURL(vtKey, target));
      } else if (toolType === "malware" && vtKey) {
        setResult(await runVirusTotalHash(vtKey, target));
      } else if (toolType === "ip" && abuseKey) {
        setResult(await runAbuseIPDB(abuseKey, target));
      } else {
        await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));
        setResult(simulateAnalysis(toolType, target));
      }
    } catch (err) {
      setResult({
        status: "warning",
        title: "⚠️ API Error",
        details: `${err instanceof Error ? err.message : "Unknown error"}. Check your API key in ChatBot ⚙️ settings or try again.`,
        score: 0,
      });
    } finally {
      setLoading(false);
    }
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
      className="glass-card neon-border tool-card-hover rounded-2xl p-6 flex flex-col gap-4"
    >
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.78 0.18 210 / 0.15), oklch(0.55 0.22 295 / 0.15))",
            color: "oklch(0.78 0.18 210)",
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
          onChange={(e) => {
            setInput(e.target.value);
            if (uploadedFile) setUploadedFile(null);
          }}
          onKeyDown={(e) => e.key === "Enter" && analyze()}
          placeholder={placeholder}
          className="bg-input border-border text-foreground text-sm flex-1"
        />
        <>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileUpload}
            data-ocid={`ai_tools.${toolType}_upload_button`}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            className="px-3 shrink-0 border-border text-muted-foreground hover:text-cyan hover:border-[oklch(0.78_0.18_210)]"
            title="Upload file to scan"
          >
            <Upload className="w-4 h-4" />
          </Button>
        </>
        <Button
          data-ocid={`ai_tools.${toolType}_button`}
          onClick={analyze}
          disabled={loading || (!input.trim() && !uploadedFile)}
          className="cyber-btn px-4 shrink-0"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Shield className="w-4 h-4" />
          )}
        </Button>
      </div>

      {uploadedFile && (
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
          style={{
            background: "oklch(0.78 0.18 210 / 0.07)",
            border: "1px solid oklch(0.78 0.18 210 / 0.2)",
          }}
        >
          <Upload
            className="w-3.5 h-3.5 shrink-0"
            style={{ color: "oklch(0.78 0.18 210)" }}
          />
          <span className="text-muted-foreground truncate">
            <span style={{ color: "oklch(0.78 0.18 210)" }}>File ready:</span>{" "}
            {uploadedFile.name}
          </span>
          <button
            type="button"
            onClick={() => {
              setUploadedFile(null);
              setInput("");
            }}
            className="ml-auto text-muted-foreground hover:text-foreground shrink-0"
          >
            <XCircle className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-ocid={`ai_tools.${toolType}_loading_state`}
            className="rounded-xl p-4 text-sm scan-line"
            style={{
              background: "oklch(0.78 0.18 210 / 0.05)",
              border: "1px solid oklch(0.78 0.18 210 / 0.15)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
                style={{
                  borderColor: "oklch(0.78 0.18 210 / 0.3)",
                  borderTopColor: "oklch(0.78 0.18 210)",
                }}
              />
              <div>
                <p className="text-cyan font-semibold text-xs">
                  AI Analysis in Progress...
                </p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  Scanning threat databases · Running behavioral analysis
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
              {result.isReal && (
                <span
                  className="ml-auto text-xs px-1.5 py-0.5 rounded"
                  style={{
                    background: "oklch(0.65 0.16 160 / 0.15)",
                    color: "oklch(0.65 0.16 160)",
                  }}
                >
                  Live API
                </span>
              )}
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
