import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { label: "Home",     href: "#home",     icon: "🏠" },
  { label: "Skills",   href: "#skills",   icon: "⚡" },
  { label: "Projects", href: "#projects", icon: "🚀" },
  { label: "Games",    href: "#games",    icon: "🎮" },
  { label: "Contact",  href: "#contact",  icon: "✉️" },
];

export default function MobileNav() {
  const [active, setActive] = useState("home");

  // Watch which snap section is in view via the scroll container
  useEffect(() => {
    const container = document.querySelector(".snap-container");
    if (!container) return;

    const onScroll = () => {
      const sections = ["home", "skills", "projects", "games", "contact"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setActive(id);
          break;
        }
      }
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="mx-3 mb-3 backdrop-blur-2xl bg-black/70 border border-white/10 rounded-2xl shadow-2xl shadow-black/40">
        <div className="flex justify-around items-center py-2 px-1">
          {LINKS.map((link) => {
            const isActive = active === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActive(link.href.replace("#", ""))}
                className="flex flex-col items-center gap-0.5 flex-1 py-1.5 rounded-xl transition-all duration-200 relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-active"
                    className="absolute inset-0 rounded-xl bg-purple-500/15 border border-purple-500/25"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="text-lg leading-none relative z-10">{link.icon}</span>
                <span
                  className={`text-[10px] font-semibold relative z-10 transition-colors duration-200
                    ${isActive ? "text-purple-300" : "text-white/35"}`}
                >
                  {link.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
