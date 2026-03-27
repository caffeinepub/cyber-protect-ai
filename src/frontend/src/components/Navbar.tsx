import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { LogOut, Menu, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/tools", label: "Tools" },
  { to: "/study", label: "Study" },
  { to: "/features", label: "Features" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "oklch(0.08 0.02 250 / 0.92)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: "1px solid oklch(0.78 0.18 210 / 0.2)",
        boxShadow:
          "0 1px 0 oklch(0.78 0.18 210 / 0.1), 0 4px 20px oklch(0.08 0.02 250 / 0.8)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            data-ocid="nav.home_link"
            className="flex items-center gap-2.5 group"
          >
            <div className="relative">
              <img
                src="/assets/uploads/img_20260327_122423-019d2e12-f49a-72cc-802e-1d06bea9f9fd-1.jpg"
                alt="Cyber Protect AI Logo"
                className="w-8 h-8 object-contain rounded-xl transition-all duration-300 group-hover:shadow-[0_0_12px_oklch(0.78_0.18_210/0.7)]"
              />
            </div>
            <span
              className="font-display font-bold text-lg transition-all duration-300"
              style={{ color: "oklch(0.94 0.01 240)" }}
            >
              Cyber Protect{" "}
              <span
                style={{
                  color: "oklch(0.78 0.18 210)",
                  textShadow: "0 0 12px oklch(0.78 0.18 210 / 0.7)",
                }}
              >
                AI
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={`nav.${link.label.toLowerCase()}_link`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname === link.to
                    ? "text-cyan"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                style={
                  pathname === link.to
                    ? {
                        background: "oklch(0.78 0.18 210 / 0.1)",
                        textShadow: "0 0 8px oklch(0.78 0.18 210 / 0.6)",
                      }
                    : undefined
                }
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="w-4 h-4" />
                <span>{user.name}</span>
              </div>
            )}
            <Button
              variant="outline"
              size="sm"
              data-ocid="nav.logout_button"
              onClick={logout}
              className="border-border text-muted-foreground hover:text-foreground hover:border-[oklch(0.78_0.18_210)] hover:shadow-[0_0_8px_oklch(0.78_0.18_210/0.3)] gap-2 transition-all duration-200"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>

          <button
            type="button"
            className="md:hidden text-foreground p-2 rounded-lg transition-all duration-200 hover:bg-muted"
            onClick={() => setOpen(!open)}
            data-ocid="nav.mobile_toggle"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{
              background: "oklch(0.08 0.02 250 / 0.98)",
              borderTop: "1px solid oklch(0.78 0.18 210 / 0.2)",
            }}
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  data-ocid={`nav.mobile_${link.label.toLowerCase()}_link`}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === link.to
                      ? "text-cyan bg-[oklch(0.78_0.18_210/0.1)]"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-border/40">
                {user && (
                  <p className="px-4 py-2 text-sm text-muted-foreground">
                    {user.name}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  data-ocid="nav.mobile_logout_button"
                  className="flex items-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
