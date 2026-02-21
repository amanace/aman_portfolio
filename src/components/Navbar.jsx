import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Games", href: "#games" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Listen to the snap-container scroll, not window
    const container = document.querySelector(".snap-container");
    if (!container) return;
    const onScroll = () => setScrolled(container.scrollTop > 40);
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled
          ? "backdrop-blur-2xl bg-white/80 dark:bg-black/60 border-b border-black/10 dark:border-white/10 shadow-lg shadow-black/5"
          : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Brand */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          className="text-xl font-black tracking-tight"
        >
          <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 dark:from-purple-400 dark:via-violet-400 dark:to-fuchsia-400 bg-clip-text text-transparent">
            Aman
          </span>
          <span className="text-gray-400 dark:text-white/30">.dev</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-1 items-center bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-black/10 dark:border-white/10 rounded-2xl px-2 py-1.5">
          {LINKS.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              whileHover={{ y: -1 }}
              whileTap={{ y: 0 }}
              className="relative px-4 py-2 rounded-xl text-sm font-medium
              text-gray-600 dark:text-white/60
              hover:text-gray-900 dark:hover:text-white
              hover:bg-gray-100 dark:hover:bg-white/10
              transition-all duration-200"
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="hidden md:flex px-4 py-2 rounded-xl text-sm font-semibold text-white
            bg-gradient-to-r from-green-500 to-emerald-600 dark:from-purple-500 dark:to-violet-600
            shadow-md shadow-green-500/20 dark:shadow-purple-500/20
            hover:shadow-lg transition-all duration-300"
          >
            Hire Me
          </motion.a>
          <ThemeToggle />
        </div>
      </div>
    </motion.nav>
  );
}
