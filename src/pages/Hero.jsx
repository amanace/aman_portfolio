import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

// Single animated leaf component
function FloatingLeaf({ style, animate, transition, svgClass }) {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      animate={animate}
      transition={transition}
      className={`pointer-events-none select-none absolute ${svgClass}`}
    >
      <path
        d="M100 10 C 160 40, 180 120, 100 190 C 20 120, 40 40, 100 10 Z"
        className="fill-green-500 dark:fill-purple-500"
        style={{ opacity: 0.85 }}
      />
      <path
        d="M100 20 L100 180"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path d="M100 55 C 80 65, 68 80, 58 95" stroke="white" strokeWidth="2" fill="none" opacity="0.4" />
      <path d="M100 90 C 122 100, 132 115, 142 130" stroke="white" strokeWidth="2" fill="none" opacity="0.4" />
      <path d="M100 72 C 75 82, 64 97, 52 112" stroke="white" strokeWidth="1.5" fill="none" opacity="0.3" />
      <path d="M100 108 C 128 118, 138 133, 150 148" stroke="white" strokeWidth="1.5" fill="none" opacity="0.3" />
    </motion.svg>
  );
}

// Particle sparkle
function Sparkle({ x, y, delay, size }) {
  return (
    <motion.div
      className="absolute rounded-full bg-purple-400/60 dark:bg-purple-300/50 pointer-events-none"
      style={{ left: x, top: y, width: size, height: size }}
      animate={{
        y: [0, -60, -120],
        opacity: [0, 1, 0],
        scale: [0.3, 1, 0.2],
      }}
      transition={{
        duration: 3.5,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  );
}

// Typewriter effect
function Typewriter({ words }) {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const word = words[index];
    if (!deleting && sub < word.length) {
      const t = setTimeout(() => {
        setText(word.slice(0, sub + 1));
        setSub((s) => s + 1);
      }, 80);
      return () => clearTimeout(t);
    } else if (!deleting && sub === word.length) {
      const t = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(t);
    } else if (deleting && sub > 0) {
      const t = setTimeout(() => {
        setText(word.slice(0, sub - 1));
        setSub((s) => s - 1);
      }, 40);
      return () => clearTimeout(t);
    } else if (deleting && sub === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }
  }, [sub, deleting, index, words]);

  return (
    <span className="text-purple-600 dark:text-purple-400 font-bold">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  );
}

const LEAVES = [
  {
    id: 1,
    top: "6%", right: "6%",
    size: "w-36 sm:w-52 md:w-64",
    animX: [0, -130, 60, -70, 30, 0],
    animY: [0, -30, 40, -20, 15, 0],
    animR: [0, 22, -30, 18, -10, 0],
    duration: 7,
    delay: 0,
    opacity: 1,
  },
  {
    id: 2,
    top: "18%", left: "3%",
    size: "w-20 sm:w-28",
    animX: [0, 80, -50, 40, 0],
    animY: [0, 40, -30, 20, 0],
    animR: [0, -35, 45, -20, 0],
    duration: 9,
    delay: 1.5,
    opacity: 0.7,
  },
  {
    id: 3,
    top: "60%", right: "3%",
    size: "w-16 sm:w-24",
    animX: [0, -60, 30, -20, 0],
    animY: [0, -50, 30, -15, 0],
    animR: [0, 55, -40, 25, 0],
    duration: 8,
    delay: 2.5,
    opacity: 0.6,
  },
  {
    id: 4,
    top: "75%", left: "8%",
    size: "w-12 sm:w-16",
    animX: [0, 40, -25, 15, 0],
    animY: [0, -30, 20, -10, 0],
    animR: [0, -60, 45, -30, 0],
    duration: 6,
    delay: 3.5,
    opacity: 0.5,
  },
  {
    id: 5,
    top: "35%", right: "18%",
    size: "w-10 sm:w-14",
    animX: [0, -40, 20, -10, 0],
    animY: [0, -25, 15, -8, 0],
    animR: [0, 70, -50, 30, 0],
    duration: 5.5,
    delay: 0.8,
    opacity: 0.45,
  },
];

const SPARKLES = [
  { x: "15%", y: "25%", size: 8, delay: 0 },
  { x: "75%", y: "45%", size: 5, delay: 0.7 },
  { x: "30%", y: "70%", size: 6, delay: 1.4 },
  { x: "80%", y: "20%", size: 4, delay: 2.1 },
  { x: "55%", y: "80%", size: 7, delay: 0.35 },
  { x: "10%", y: "55%", size: 5, delay: 1.8 },
  { x: "65%", y: "60%", size: 4, delay: 2.6 },
];

export default function Hero() {
  // scrollY from window won't fire inside snap-container — use motionValues instead
  const { scrollY } = useScroll({ container: { current: typeof document !== "undefined" ? document.querySelector(".snap-container") : null } });
  const leafX = useTransform(scrollY, [0, 600], [0, -300]);
  const leafY = useTransform(scrollY, [0, 600], [0, 200]);
  const leafRotate = useTransform(scrollY, [0, 600], [0, 270]);
  const leafOpacity = useTransform(scrollY, [0, 200, 600], [1, 1, 0.5]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden
      bg-gradient-to-br from-[#f8faff] via-[#f0f4ff] to-[#e8f0fe]
      dark:from-[#040608] dark:via-[#080d1a] dark:to-[#04070f]"
    >
      {/* Radial glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] 
          bg-gradient-radial from-purple-400/15 via-transparent to-transparent 
          dark:from-purple-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] 
          bg-gradient-radial from-blue-400/10 via-transparent to-transparent 
          dark:from-blue-600/15 blur-3xl" />
        <div className="absolute top-1/3 left-0 w-[400px] h-[300px] 
          bg-gradient-radial from-emerald-400/10 via-transparent to-transparent 
          dark:from-emerald-600/10 blur-3xl" />
      </div>

      {/* Animated grid/noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(100,80,255,0.5) 1px, transparent 1px), 
            linear-gradient(90deg, rgba(100,80,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Sparkles */}
      {SPARKLES.map((s, i) => (
        <Sparkle key={i} {...s} />
      ))}

      {/* Floating Orbs */}
      <motion.div
        animate={{ y: [0, -35, 0], x: [0, 15, 0], scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        className="absolute top-16 left-16 w-56 h-56 bg-purple-500/15 dark:bg-purple-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 45, 0], x: [0, -20, 0], scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-16 right-24 w-72 h-72 bg-blue-500/15 dark:bg-blue-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 25, 0], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/2 left-1/3 w-40 h-40 bg-emerald-500/10 dark:bg-emerald-400/15 rounded-full blur-3xl"
      />

      {/* Main scrolled leaf (biggest) */}
      <motion.div
        style={{ x: leafX, y: leafY, rotate: leafRotate, opacity: leafOpacity }}
        animate={{
          x: [0, -140, 90, -60, 30, 0],
          y: [0, -45, 30, -25, 10, 0],
          rotate: [0, 28, -32, 20, -8, 0],
        }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        className="absolute top-6 right-6 w-40 sm:w-56 md:w-72 pointer-events-none select-none drop-shadow-2xl z-10"
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <radialGradient id="leafGrad" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </radialGradient>
            <radialGradient id="leafGradDark" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#7c3aed" />
            </radialGradient>
            <filter id="leafGlow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <path
            d="M100 10 C 160 40, 180 120, 100 190 C 20 120, 40 40, 100 10 Z"
            className="fill-green-500 dark:fill-purple-600"
            filter="url(#leafGlow)"
          />
          <path d="M100 20 L100 180" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M100 50 C 78 62, 66 78, 56 95" stroke="white" strokeWidth="2.5" fill="none" opacity="0.5" />
          <path d="M100 85 C 124 97, 135 113, 145 130" stroke="white" strokeWidth="2.5" fill="none" opacity="0.5" />
          <path d="M100 68 C 73 80, 60 96, 48 112" stroke="white" strokeWidth="1.5" fill="none" opacity="0.35" />
          <path d="M100 105 C 130 117, 142 133, 155 150" stroke="white" strokeWidth="1.5" fill="none" opacity="0.35" />
          {/* Shine */}
          <ellipse cx="80" cy="50" rx="18" ry="28" fill="white" opacity="0.12" transform="rotate(-20 80 50)" />
        </svg>
      </motion.div>

      {/* Extra smaller leaves */}
      {LEAVES.slice(1).map((leaf) => (
        <motion.div
          key={leaf.id}
          className={`absolute ${leaf.size} drop-shadow-xl`}
          style={{
            top: leaf.top,
            ...(leaf.right ? { right: leaf.right } : { left: leaf.left }),
            opacity: leaf.opacity,
          }}
          animate={{
            x: leaf.animX,
            y: leaf.animY,
            rotate: leaf.animR,
          }}
          transition={{
            repeat: Infinity,
            duration: leaf.duration,
            delay: leaf.delay,
            ease: "easeInOut",
          }}
        >
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path
              d="M100 10 C 160 40, 180 120, 100 190 C 20 120, 40 40, 100 10 Z"
              className="fill-green-400 dark:fill-purple-500"
            />
            <path d="M100 20 L100 180" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.6" />
            <path d="M100 55 C 78 65, 68 80, 58 95" stroke="white" strokeWidth="2" fill="none" opacity="0.4" />
            <path d="M100 90 C 122 100, 133 115, 143 130" stroke="white" strokeWidth="2" fill="none" opacity="0.4" />
          </svg>
        </motion.div>
      ))}

      {/* Wind effect lines */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px bg-gradient-to-r from-transparent via-green-400/30 dark:via-purple-400/30 to-transparent pointer-events-none"
          style={{
            top: `${20 + i * 18}%`,
            left: 0,
            right: 0,
          }}
          animate={{
            x: [-200, 400, -200],
            opacity: [0, 0.6, 0],
            scaleX: [0.5, 1.5, 0.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + i * 0.8,
            delay: i * 1.2,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-3xl mx-auto text-center px-6 py-10 md:py-14 rounded-3xl
        backdrop-blur-2xl bg-white/30 dark:bg-black/20
        border border-white/60 dark:border-white/10
        shadow-[0_8px_60px_rgba(100,80,255,0.15)] dark:shadow-[0_8px_60px_rgba(120,80,255,0.25)]"
      >
        {/* Subtle inner glow */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/40 via-transparent to-purple-200/20 dark:from-white/5 dark:to-purple-500/10 pointer-events-none" />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6
          bg-green-100 dark:bg-purple-500/20 
          border border-green-300 dark:border-purple-500/40
          text-green-700 dark:text-purple-300 text-sm font-medium"
        >
          <motion.span
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="w-2 h-2 rounded-full bg-green-500 dark:bg-purple-400 inline-block"
          />
          Open to opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-5xl md:text-7xl font-black tracking-tight text-gray-900 dark:text-white leading-none"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 dark:from-purple-400 dark:via-violet-400 dark:to-fuchsia-400 bg-clip-text text-transparent">
            Aman
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-5 text-xl md:text-2xl text-gray-600 dark:text-white/60 font-light"
        >
          I build{" "}
          <Typewriter
            words={[
              "scalable backends",
              "clean UIs",
              "event-driven systems",
              "real-time apps",
              "graph databases",
            ]}
          />
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-3 text-base text-gray-500 dark:text-white/40"
        >
          Full Stack Developer · Java & Spring Boot · React & Tailwind
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-2xl font-semibold text-white
            bg-gradient-to-r from-green-500 to-emerald-600
            dark:from-purple-500 dark:to-violet-600
            shadow-lg shadow-green-500/30 dark:shadow-purple-500/30
            hover:shadow-xl hover:shadow-green-500/40 dark:hover:shadow-purple-500/40
            transition-all duration-300"
          >
            View Projects 🚀
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-2xl font-semibold
            border-2 border-gray-200 dark:border-white/20
            text-gray-700 dark:text-white
            hover:bg-gray-100 dark:hover:bg-white/10
            hover:border-gray-300 dark:hover:border-white/30
            transition-all duration-300"
          >
            Contact Me ✉️
          </motion.a>
        </motion.div>

        {/* Tech pill row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="mt-8 flex flex-wrap gap-2 justify-center"
        >
          {["Java", "Spring Boot", "React", "Kafka", "Neo4j", "Docker"].map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3 + i * 0.08 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="px-3 py-1 text-xs rounded-full
              bg-gray-100 dark:bg-white/8
              border border-gray-200 dark:border-white/10
              text-gray-600 dark:text-white/60 cursor-default"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-gray-400 dark:text-white/40"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 rounded-full border-2 border-current flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-current" />
        </motion.div>
      </motion.div>
    </section>
  );
}
