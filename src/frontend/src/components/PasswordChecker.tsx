import { Button } from "@/components/ui/button";
import { CheckCircle2, Eye, EyeOff, Lock, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface Criterion {
  label: string;
  met: boolean;
  detail: string;
}

const COMMON_PATTERNS = [
  "password",
  "123456",
  "qwerty",
  "abc123",
  "letmein",
  "monkey",
  "master",
  "dragon",
  "pass",
  "iloveyou",
  "welcome",
];

function evaluatePassword(pwd: string): {
  score: number;
  strength: string;
  color: string;
  criteria: Criterion[];
} {
  const hasUpper = /[A-Z]/.test(pwd);
  const hasLower = /[a-z]/.test(pwd);
  const hasNumber = /[0-9]/.test(pwd);
  const hasSpecial = /[^A-Za-z0-9]/.test(pwd);
  const isLongEnough = pwd.length >= 12;
  const isMediumLength = pwd.length >= 8;
  const noCommonPattern = !COMMON_PATTERNS.some((p) =>
    pwd.toLowerCase().includes(p),
  );

  const criteria: Criterion[] = [
    {
      label: "Minimum 12 characters",
      met: isLongEnough,
      detail: isLongEnough
        ? `${pwd.length} chars — great length`
        : `${pwd.length} chars — aim for 12+`,
    },
    {
      label: "Uppercase letter (A-Z)",
      met: hasUpper,
      detail: hasUpper
        ? "Uppercase letters present"
        : "Add at least one uppercase letter",
    },
    {
      label: "Lowercase letter (a-z)",
      met: hasLower,
      detail: hasLower
        ? "Lowercase letters present"
        : "Add at least one lowercase letter",
    },
    {
      label: "Number (0-9)",
      met: hasNumber,
      detail: hasNumber ? "Numbers present" : "Add at least one number",
    },
    {
      label: "Special character (!@#$…)",
      met: hasSpecial,
      detail: hasSpecial
        ? "Special characters present"
        : "Add symbols like !@#$%^&*",
    },
    {
      label: "No common patterns",
      met: noCommonPattern,
      detail: noCommonPattern
        ? "No common passwords detected"
        : "Contains a common password pattern",
    },
  ];

  // Score calculation
  let score = 0;
  if (pwd.length >= 8) score += 15;
  if (isMediumLength) score += 5;
  if (isLongEnough) score += 15;
  if (hasUpper) score += 15;
  if (hasLower) score += 15;
  if (hasNumber) score += 15;
  if (hasSpecial) score += 20;
  if (!noCommonPattern) score = Math.min(score, 25);

  let strength: string;
  let color: string;
  if (score < 20) {
    strength = "Weak";
    color = "oklch(0.65 0.22 25)";
  } else if (score < 40) {
    strength = "Fair";
    color = "oklch(0.72 0.20 40)";
  } else if (score < 60) {
    strength = "Good";
    color = "oklch(0.78 0.18 75)";
  } else if (score < 80) {
    strength = "Strong";
    color = "oklch(0.65 0.18 160)";
  } else {
    strength = "Very Strong";
    color = "oklch(0.72 0.20 160)";
  }

  return { score, strength, color, criteria };
}

export default function PasswordChecker({ index }: { index: number }) {
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const result = password.length > 0 ? evaluatePassword(password) : null;

  return (
    <div
      data-ocid={`ai_tools.item.${index}`}
      className="glass-card neon-border tool-card-hover rounded-2xl p-6 flex flex-col gap-4"
    >
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.55 0.22 295 / 0.18), oklch(0.78 0.18 210 / 0.18))",
          }}
        >
          <Lock
            className="w-5 h-5"
            style={{
              color: "oklch(0.55 0.22 295)",
              filter: "drop-shadow(0 0 6px oklch(0.55 0.22 295 / 0.8))",
            }}
          />
        </div>
        <div>
          <h3 className="font-display font-bold text-foreground">
            Password Strength Checker
          </h3>
          <p className="text-muted-foreground text-xs mt-0.5">
            Check your password strength instantly
          </p>
        </div>
      </div>

      <div className="relative">
        <input
          data-ocid="ai_tools.password_input"
          type={showPwd ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password to check strength..."
          className="w-full pr-10 px-3 h-10 rounded-xl text-sm outline-none transition-all duration-200 text-foreground placeholder:text-muted-foreground"
          style={{
            background: "oklch(0.14 0.025 250 / 0.8)",
            border: result
              ? `1px solid ${result.color.slice(0, -1)} / 0.4)`
              : "1px solid oklch(0.55 0.22 295 / 0.25)",
          }}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          data-ocid="ai_tools.password_toggle"
          onClick={() => setShowPwd((v) => !v)}
          className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
        >
          {showPwd ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </Button>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          data-ocid="ai_tools.password_success_state"
          className="flex flex-col gap-3"
        >
          {/* Strength Bar */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs text-muted-foreground">Strength</span>
              <span
                className="text-xs font-bold"
                style={{ color: result.color }}
              >
                {result.strength}
              </span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: "oklch(0.18 0.02 250)" }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result.score}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{
                  background: result.color,
                  boxShadow: `0 0 8px ${result.color}`,
                }}
              />
            </div>
          </div>

          {/* Criteria */}
          <div className="grid grid-cols-1 gap-1.5">
            {result.criteria.map((c) => (
              <div key={c.label} className="flex items-center gap-2 text-xs">
                {c.met ? (
                  <CheckCircle2
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.65 0.18 160)" }}
                  />
                ) : (
                  <XCircle
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.52 0.04 240)" }}
                  />
                )}
                <span
                  className={
                    c.met ? "text-foreground" : "text-muted-foreground"
                  }
                >
                  {c.label}
                </span>
                <span
                  className="ml-auto text-muted-foreground truncate max-w-[120px]"
                  title={c.detail}
                >
                  {c.detail}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
