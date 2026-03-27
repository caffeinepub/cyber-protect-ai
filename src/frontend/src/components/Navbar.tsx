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
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50"
      style={{
        background: "oklch(0.10 0.02 250 / 0.9)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            data-ocid="nav.home_link"
            className="flex items-center gap-2.5 group"
          >
            <img
              src="/assets/uploads/img_20260327_122423-019d2e12-f49a-72cc-802e-1d06bea9f9fd-1.jpg"
              alt="Cyber Protect AI Logo"
              className="w-8 h-8 object-contain rounded-xl"
            />
            <span className="font-display font-bold text-foreground text-lg">
              Cyber Protect <span className="text-cyan">AI</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={`nav.${link.label.toLowerCase()}_link`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === link.to
                    ? "text-cyan bg-[oklch(0.78_0.15_210/0.1)]"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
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
              className="border-border text-muted-foreground hover:text-foreground hover:border-[oklch(0.78_0.15_210)] gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>

          <button
            type="button"
            className="md:hidden text-foreground p-2"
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
            className="md:hidden border-t border-border/50 overflow-hidden"
            style={{ background: "oklch(0.10 0.02 250 / 0.97)" }}
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  data-ocid={`nav.mobile_${link.label.toLowerCase()}_link`}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    pathname === link.to
                      ? "text-cyan bg-[oklch(0.78_0.15_210/0.1)]"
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
