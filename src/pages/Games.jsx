import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TicTacToe from "../games/TicTacToe";
import RobotFight from "../games/RobotFight";
import Snake from "../games/Snake";
import MemoryMatch from "../games/MemoryMatch";

const games = [
  {
    id: "memory",
    title: "Memory Match",
    desc: "Flip cards to find matching pairs. Beat your best move count!",
    emoji: "🧠",
    color: "from-purple-500/20 to-violet-500/20",
    border: "border-purple-300/40 dark:border-purple-500/30",
    component: <MemoryMatch />,
  },
  {
    id: "ttt",
    title: "Tic Tac Toe",
    emoji: "⭕",
    desc: "Classic X vs O. Play with a friend.",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-300/40 dark:border-blue-500/30",
    component: <TicTacToe />,
  },
  {
    id: "robot",
    title: "Robot Gun Fight",
    emoji: "🤖",
    desc: "Two robots shooting. First to 0 HP loses.",
    color: "from-red-500/20 to-orange-500/20",
    border: "border-red-300/40 dark:border-red-500/30",
    component: <RobotFight />,
  },
  {
    id: "snake",
    title: "Snake",
    emoji: "🐍",
    desc: "Eat food, grow longer. Use arrow keys.",
    color: "from-emerald-500/20 to-green-500/20",
    border: "border-emerald-300/40 dark:border-emerald-500/30",
    component: <Snake />,
  },
];

export default function Games() {
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(null);

  const prev = () => setIndex((i) => (i - 1 + games.length) % games.length);
  const next = () => setIndex((i) => (i + 1) % games.length);

  return (
    <section
      id="games"
      className="relative min-h-screen py-28 px-6
      bg-gradient-to-br from-[#f8faff] via-[#f0f4ff] to-[#e8f0fe]
      dark:from-[#040608] dark:via-[#080d1a] dark:to-[#04070f]"
    >
      {/* Bg orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 60, 0] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="absolute top-10 left-1/3 w-96 h-96 bg-purple-400/8 dark:bg-purple-500/12 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, -60, 0] }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          className="absolute bottom-10 right-1/4 w-80 h-80 bg-blue-400/8 dark:bg-blue-500/12 rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-sm tracking-widest uppercase text-purple-600 dark:text-purple-400 font-semibold">
            Take a break
          </span>
          <h2 className="mt-2 text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            Mini Games 🎮
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 h-1 w-20 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
          />
          <p className="mt-3 text-gray-500 dark:text-white/40 text-sm">{games.length} games available</p>
        </motion.div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center">
          {/* Left Arrow */}
          <motion.button
            onClick={prev}
            whileHover={{ scale: 1.1, x: -2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous game"
            className="absolute left-0 md:-left-16 z-10
            p-3 md:p-4 rounded-full
            bg-white/70 dark:bg-white/10
            border border-gray-200 dark:border-white/15
            hover:bg-white dark:hover:bg-white/20
            text-gray-700 dark:text-white
            backdrop-blur-sm shadow-lg transition-all duration-200"
          >
            ←
          </motion.button>

          {/* Cards */}
          <div className="flex items-center gap-3 md:gap-8 overflow-hidden px-10 md:px-0">
            {[-1, 0, 1].map((offset) => {
              const i = (index + offset + games.length) % games.length;
              const isCenter = offset === 0;
              const g = games[i];

              return (
                <motion.div
                  key={`${g.id}-${offset}`}
                  animate={{
                    opacity: isCenter ? 1 : 0.3,
                    scale: isCenter ? 1 : 0.82,
                    y: isCenter ? 0 : 24,
                    filter: isCenter ? "blur(0px)" : "blur(1px)",
                  }}
                  transition={{ type: "spring", stiffness: 240, damping: 24 }}
                  className={`relative rounded-2xl p-6
                  backdrop-blur-xl
                  bg-gradient-to-br ${g.color}
                  border ${g.border}
                  shadow-2xl
                  ${isCenter ? "cursor-pointer" : "pointer-events-none"}
                  transition-all duration-300`}
                  onClick={() => isCenter && setActive(g)}
                  style={{ width: isCenter ? "min(340px, 80vw)" : "min(220px, 55vw)", flexShrink: 0 }}
                >
                  {/* Emoji icon */}
                  <div className="text-4xl mb-3">{g.emoji}</div>

                  <h3 className="text-lg font-bold mb-1 text-gray-900 dark:text-white">
                    {g.title}
                  </h3>
                  <p className="text-gray-600 dark:text-white/60 text-sm mb-4 leading-relaxed">
                    {g.desc}
                  </p>

                  {isCenter && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <motion.span
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold
                        bg-white/70 dark:bg-white/15
                        border border-white/80 dark:border-white/20
                        text-gray-800 dark:text-white
                        hover:bg-white dark:hover:bg-white/25 transition"
                        whileHover={{ x: 2 }}
                      >
                        Play Now →
                      </motion.span>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right Arrow */}
          <motion.button
            onClick={next}
            whileHover={{ scale: 1.1, x: 2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next game"
            className="absolute right-0 md:-right-16 z-10
            p-3 md:p-4 rounded-full
            bg-white/70 dark:bg-white/10
            border border-gray-200 dark:border-white/15
            hover:bg-white dark:hover:bg-white/20
            text-gray-700 dark:text-white
            backdrop-blur-sm shadow-lg transition-all duration-200"
          >
            →
          </motion.button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {games.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`transition-all duration-300 rounded-full
                ${i === index
                  ? "w-6 h-2 bg-purple-500"
                  : "w-2 h-2 bg-gray-300 dark:bg-white/20 hover:bg-gray-400 dark:hover:bg-white/40"
                }`}
            />
          ))}
        </div>
      </div>

      {/* Play Overlay */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center
            bg-black/50 dark:bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.88, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.88, y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl mx-3 rounded-3xl p-4 sm:p-6
              backdrop-blur-2xl
              bg-white/90 dark:bg-gray-950/90
              border border-white/70 dark:border-white/10
              shadow-[0_20px_80px_rgba(0,0,0,0.3)]"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{active.emoji}</span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {active.title}
                  </h3>
                </div>
                <motion.button
                  onClick={() => setActive(null)}
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  className="p-2 rounded-xl
                  bg-gray-100 dark:bg-white/10
                  border border-gray-200 dark:border-white/10
                  text-gray-500 dark:text-white/60
                  hover:bg-gray-200 dark:hover:bg-white/20
                  transition-all duration-200 font-bold"
                >
                  ✕
                </motion.button>
              </div>

              <p className="text-gray-500 dark:text-white/50 text-sm mb-5">{active.desc}</p>

              <div className="relative flex justify-center">
                {active.component}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
