import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Lock, Mail, Shield, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const switchMode = (m: "login" | "signup") => {
    setMode(m);
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    if (mode === "login") {
      const ok = login(email, password);
      if (!ok) setError("Invalid email or password. Please try again.");
    } else {
      if (!name.trim()) {
        setError("Please enter your full name.");
        setLoading(false);
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        setLoading(false);
        return;
      }
      const ok = signup(name, email, password);
      if (!ok) {
        setError("An account with this email already exists.");
      } else {
        // Switch to login with pre-filled email so user can log in immediately
        setSuccess("Account created! Now log in with your credentials.");
        setMode("login");
        setName("");
        setPassword("");
        // Keep email so user does not have to retype it
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background cyber-grid flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[oklch(0.78_0.15_210/0.06)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[oklch(0.55_0.18_295/0.06)] blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="glass-card neon-border rounded-2xl p-8 scan-line">
          <div className="flex flex-col items-center mb-8">
            <div
              className="flex items-center justify-center w-20 h-20 rounded-2xl mb-4 animate-pulse-glow"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.15 210 / 0.15), oklch(0.55 0.18 295 / 0.15))",
              }}
            >
              <img
                src="/assets/uploads/img_20260327_122423-019d2e12-f49a-72cc-802e-1d06bea9f9fd-1.jpg"
                alt="Cyber Protect AI Logo"
                className="w-14 h-14 object-contain rounded-xl"
              />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Cyber Protect <span className="text-cyan">AI</span>
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Advanced AI Cybersecurity Platform
            </p>
          </div>

          <div
            className="flex rounded-xl p-1 mb-6"
            style={{ background: "oklch(0.12 0.02 250)" }}
          >
            {(["login", "signup"] as const).map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => switchMode(m)}
                data-ocid={`auth.${m}_tab`}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  mode === m
                    ? "text-background cyber-btn shadow-neon-cyan"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m === "login" ? "Login" : "Sign Up"}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              initial={{ opacity: 0, x: mode === "login" ? -16 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === "login" ? 16 : -16 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {mode === "signup" && (
                <div className="space-y-1.5">
                  <Label
                    htmlFor="name"
                    className="text-foreground/80 text-xs font-semibold uppercase tracking-wider"
                  >
                    Full Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="name"
                      data-ocid="auth.name_input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="pl-10 bg-input border-border focus:border-[oklch(0.78_0.15_210)] text-foreground"
                    />
                  </div>
                </div>
              )}
              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="text-foreground/80 text-xs font-semibold uppercase tracking-wider"
                >
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    data-ocid="auth.email_input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="pl-10 bg-input border-border focus:border-[oklch(0.78_0.15_210)] text-foreground"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="password"
                  className="text-foreground/80 text-xs font-semibold uppercase tracking-wider"
                >
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPw ? "text" : "password"}
                    data-ocid="auth.password_input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                    className="pl-10 pr-10 bg-input border-border focus:border-[oklch(0.78_0.15_210)] text-foreground"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPw ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {success && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-green-400 bg-green-400/10 border border-green-400/20 rounded-lg px-3 py-2"
                >
                  \u2713 {success}
                </motion.p>
              )}

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  data-ocid="auth.error_state"
                  className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2"
                >
                  {error}
                </motion.p>
              )}

              <Button
                type="submit"
                data-ocid={`auth.${mode}_button`}
                disabled={loading}
                className="w-full cyber-btn mt-2 h-11 text-sm"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    {mode === "login"
                      ? "Authenticating..."
                      : "Creating Account..."}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    {mode === "login" ? "Login" : "Create Account"}
                  </span>
                )}
              </Button>
            </motion.form>
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-border/40">
            <p className="text-center text-xs text-muted-foreground/60 leading-relaxed">
              Created by{" "}
              <span style={{ color: "oklch(0.78 0.15 210 / 0.8)" }}>
                Yuvaraj V
              </span>
              {" | "}
              <span style={{ color: "oklch(0.78 0.15 210 / 0.8)" }}>
                Yuvaraj PS
              </span>
              {" | "}
              <span style={{ color: "oklch(0.78 0.15 210 / 0.8)" }}>
                Yuvan Shakthi B
              </span>
              {" | "}
              <span style={{ color: "oklch(0.78 0.15 210 / 0.8)" }}>
                Thiyanesh S
              </span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
