import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EMOJIS = ["🚀", "🐍", "⚡", "🎯", "🔥", "🌊", "💎", "🎮"];

function createDeck() {
  const doubled = [...EMOJIS, ...EMOJIS];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled.map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));
}

export default function MemoryMatch() {
  const [cards, setCards] = useState(createDeck);
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [won, setWon] = useState(false);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [bestScore, setBestScore] = useState(() => {
    try { return parseInt(localStorage.getItem("memoryBest") || "0") || 0; }
    catch { return 0; }
  });

  // Timer
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  // Check win
  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.matched)) {
      setWon(true);
      setRunning(false);
      const score = moves;
      if (bestScore === 0 || score < bestScore) {
        setBestScore(score);
        try { localStorage.setItem("memoryBest", String(score)); } catch {}
      }
    }
  }, [cards, moves, bestScore]);

  // Check selected pair
  useEffect(() => {
    if (selected.length !== 2) return;
    setLocked(true);
    const [a, b] = selected;
    if (cards[a].emoji === cards[b].emoji) {
      setCards((prev) =>
        prev.map((c) => (c.id === a || c.id === b ? { ...c, matched: true } : c))
      );
      setSelected([]);
      setLocked(false);
    } else {
      const t = setTimeout(() => {
        setCards((prev) =>
          prev.map((c) => (c.id === a || c.id === b ? { ...c, flipped: false } : c))
        );
        setSelected([]);
        setLocked(false);
      }, 900);
      return () => clearTimeout(t);
    }
    setMoves((m) => m + 1);
  }, [selected]);

  const flip = useCallback((id) => {
    if (locked) return;
    if (selected.length === 2) return;
    if (selected.includes(id)) return;
    if (cards.find((c) => c.id === id)?.matched) return;

    if (!running && moves === 0) setRunning(true);

    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, flipped: true } : c))
    );
    setSelected((s) => [...s, id]);
  }, [locked, selected, cards, running, moves]);

  function restart() {
    setCards(createDeck());
    setSelected([]);
    setMoves(0);
    setLocked(false);
    setWon(false);
    setTime(0);
    setRunning(false);
  }

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const matched = cards.filter((c) => c.matched).length / 2;

  return (
    <div className="w-full max-w-sm mx-auto select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="text-center">
          <div className="text-2xl font-black text-gray-900 dark:text-white">{moves}</div>
          <div className="text-xs text-gray-400 dark:text-white/40 uppercase tracking-wider">Moves</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-black text-purple-600 dark:text-purple-400">{matched}/{EMOJIS.length}</div>
          <div className="text-xs text-gray-400 dark:text-white/40 uppercase tracking-wider">Matched</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-black text-gray-900 dark:text-white">{fmt(time)}</div>
          <div className="text-xs text-gray-400 dark:text-white/40 uppercase tracking-wider">Time</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4 h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-green-500 to-purple-500"
          animate={{ width: `${(matched / EMOJIS.length) * 100}%` }}
          transition={{ type: "spring", stiffness: 120 }}
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-2.5">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            onClick={() => flip(card.id)}
            className={`relative h-16 rounded-xl cursor-pointer
              ${card.matched ? "cursor-default" : ""}
              ${!card.flipped && !card.matched ? "hover:scale-105" : ""}
            `}
            whileHover={!card.flipped && !card.matched ? { scale: 1.06 } : {}}
            whileTap={!card.flipped && !card.matched ? { scale: 0.95 } : {}}
            style={{ perspective: 600 }}
          >
            <motion.div
              className="w-full h-full relative"
              animate={{ rotateY: card.flipped || card.matched ? 180 : 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Back face */}
              <div
                className="absolute inset-0 rounded-xl flex items-center justify-center
                bg-gradient-to-br from-purple-500 to-violet-600
                dark:from-purple-600 dark:to-violet-700
                border border-purple-400/30 shadow-md shadow-purple-500/20"
                style={{ backfaceVisibility: "hidden" }}
              >
                <span className="text-2xl opacity-70">🂠</span>
              </div>

              {/* Front face */}
              <div
                className={`absolute inset-0 rounded-xl flex items-center justify-center
                border shadow-md
                ${card.matched
                  ? "bg-gradient-to-br from-green-400/30 to-emerald-500/30 border-green-400/50 dark:from-green-500/20 dark:to-emerald-600/20 dark:border-green-500/40"
                  : "bg-gradient-to-br from-white/80 to-gray-100/80 border-gray-200 dark:from-white/10 dark:to-white/5 dark:border-white/20"
                }`}
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <motion.span
                  className="text-2xl"
                  animate={card.matched ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  {card.emoji}
                </motion.span>
              </div>
            </motion.div>

            {/* Match sparkle */}
            <AnimatePresence>
              {card.matched && (
                <motion.div
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 rounded-xl bg-green-400/30 pointer-events-none"
                />
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Best score */}
      {bestScore > 0 && (
        <div className="mt-3 text-center text-xs text-gray-400 dark:text-white/30">
          🏆 Best: {bestScore} moves
        </div>
      )}

      {/* Restart */}
      <motion.button
        onClick={restart}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="mt-4 w-full py-2.5 rounded-xl font-semibold text-sm
        bg-gray-100 dark:bg-white/8
        border border-gray-200 dark:border-white/10
        text-gray-700 dark:text-white/70
        hover:bg-gray-200 dark:hover:bg-white/15
        transition-all duration-200"
      >
        🔄 New Game
      </motion.button>

      {/* Win overlay */}
      <AnimatePresence>
        {won && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center rounded-2xl
            bg-black/40 dark:bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.7, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="text-center p-6 rounded-2xl
              bg-white/90 dark:bg-gray-900/90
              border border-white/60 dark:border-white/10 shadow-2xl"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                transition={{ duration: 0.6 }}
                className="text-5xl mb-3"
              >
                🎉
              </motion.div>
              <div className="text-xl font-black text-gray-900 dark:text-white mb-1">You Won!</div>
              <div className="text-sm text-gray-500 dark:text-white/50 mb-1">{moves} moves · {fmt(time)}</div>
              {bestScore === moves && (
                <div className="text-xs text-yellow-500 font-semibold mb-3">🏆 New Best Score!</div>
              )}
              <motion.button
                onClick={restart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-2 rounded-xl font-bold text-sm text-white
                bg-gradient-to-r from-purple-500 to-violet-600
                shadow-md shadow-purple-500/30"
              >
                Play Again
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
