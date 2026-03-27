import { Cookie, Shield } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) setVisible(true);
  }, []);

  function handleAccept() {
    localStorage.setItem("cookieConsent", "accepted");
    setVisible(false);
  }

  function handleDecline() {
    localStorage.setItem("cookieConsent", "declined");
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          data-ocid="cookie.panel"
          className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2"
          style={{
            background: "rgba(10, 15, 30, 0.85)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid rgba(0, 200, 255, 0.25)",
            borderRadius: "1rem",
            boxShadow:
              "0 0 32px rgba(0, 200, 255, 0.12), 0 8px 32px rgba(0,0,0,0.5)",
          }}
        >
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex flex-1 items-start gap-3">
              <div
                className="mt-0.5 flex-shrink-0 rounded-full p-2"
                style={{
                  background: "rgba(0, 200, 255, 0.1)",
                  border: "1px solid rgba(0, 200, 255, 0.3)",
                }}
              >
                <Cookie className="h-4 w-4" style={{ color: "#00c8ff" }} />
              </div>
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "#e2f0ff" }}
                >
                  🔒 Cookie Notice
                </p>
                <p
                  className="mt-0.5 text-xs leading-relaxed"
                  style={{ color: "rgba(180,200,230,0.8)" }}
                >
                  We use cookies to enhance your experience, analyze site
                  traffic, and keep your session secure. Your privacy is our
                  priority.
                </p>
              </div>
            </div>
            <div className="flex flex-shrink-0 items-center gap-2">
              <button
                type="button"
                data-ocid="cookie.cancel_button"
                onClick={handleDecline}
                className="rounded-lg px-4 py-2 text-xs font-medium transition-all duration-200 hover:bg-white/5"
                style={{
                  color: "rgba(160,185,220,0.8)",
                  border: "1px solid rgba(100,130,180,0.25)",
                }}
              >
                Decline
              </button>
              <button
                type="button"
                data-ocid="cookie.confirm_button"
                onClick={handleAccept}
                className="relative overflow-hidden rounded-lg px-5 py-2 text-xs font-semibold transition-all duration-200"
                style={{
                  background:
                    "linear-gradient(135deg, #00c8ff 0%, #7b2fff 100%)",
                  color: "#fff",
                  boxShadow: "0 0 16px rgba(0,200,255,0.35)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 0 24px rgba(0,200,255,0.6)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 0 16px rgba(0,200,255,0.35)";
                }}
              >
                <span className="flex items-center gap-1.5">
                  <Shield className="h-3 w-3" />
                  Accept All
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
