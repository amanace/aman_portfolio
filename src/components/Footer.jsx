import { motion } from "framer-motion";

const LINKS = [
  { label: "Home",     href: "#home" },
  { label: "Skills",   href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Games",    href: "#games" },
  { label: "Contact",  href: "#contact" },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/amanace",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/amankumar-ace",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:aman.ace0701@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
      </svg>
    ),
  },
];

function MiniLeaf({ style, animate, transition }) {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      animate={animate}
      transition={transition}
      className="absolute pointer-events-none select-none"
    >
      <path
        d="M100 10 C 160 40, 180 120, 100 190 C 20 120, 40 40, 100 10 Z"
        className="fill-green-500 dark:fill-purple-500"
        opacity="0.08"youremail
      />
    </motion.svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden w-full
      border-t border-white/8 pb-20 md:pb-0">

      {/* Decorative bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-green-500/6 rounded-full blur-3xl" />
        <MiniLeaf
          style={{ width: 160, top: -20, left: "4%" }}
          animate={{ rotate: [0, 12, -8, 0], y: [0, -8, 4, 0] }}
          transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
        />
        <MiniLeaf
          style={{ width: 100, bottom: 20, right: "6%" }}
          animate={{ rotate: [0, -18, 10, 0], y: [0, 6, -4, 0] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
        />
        <MiniLeaf
          style={{ width: 70, top: "35%", right: "18%" }}
          animate={{ rotate: [0, 28, -18, 0], y: [0, -10, 6, 0] }}
          transition={{ repeat: Infinity, duration: 11, ease: "easeInOut", delay: 1 }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-8">

        {/* Top grid — stacks on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <motion.div whileHover={{ scale: 1.02 }} className="inline-block mb-4">
              <span className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 dark:from-purple-400 dark:via-violet-400 dark:to-fuchsia-400 bg-clip-text text-transparent">
                Aman
              </span>
              <span className="text-2xl sm:text-3xl font-black text-white/20">.dev</span>
            </motion.div>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs">
              Full Stack Developer building scalable backends, event-driven systems, and clean user interfaces.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full
              bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
              <motion.span
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
              />
              Open to work
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white/60 font-semibold text-xs uppercase tracking-widest mb-5">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-2.5 gap-x-4">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="text-white/40 hover:text-white/90 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-purple-500/40 group-hover:bg-purple-400 transition-colors flex-shrink-0" />
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack + Socials */}
          <div>
            <h4 className="text-white/60 font-semibold text-xs uppercase tracking-widest mb-5">
              Built with
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {["React", "Tailwind CSS", "Framer Motion", "Vite", "Java", "Spring Boot"].map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.07, y: -1 }}
                  className="px-3 py-1 text-xs rounded-full
                  bg-white/6 border border-white/10
                  text-white/45 hover:text-white/80 hover:bg-white/10
                  transition-all duration-200 cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-xl
                  bg-white/6 border border-white/10
                  text-white/45 hover:text-white
                  hover:bg-purple-500/20 hover:border-purple-500/30
                  transition-all duration-300"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-px bg-gradient-to-r from-transparent via-white/12 to-transparent mb-7"
        />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-white/25 text-xs text-center sm:text-left">
          <p>© {year} Aman. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-red-400"
            >
              ♥
            </motion.span>
            using React + Tailwind + Framer Motion
          </p>
          <p>v2.0 · {year}</p>
        </div>
      </div>
    </footer>
  );
}
