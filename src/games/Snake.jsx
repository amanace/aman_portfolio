import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GRID = 18;
const SPEEDS = { Slow: 200, Normal: 130, Fast: 70 };
const DIRS = {
  ArrowUp:    { x: 0,  y: -1 },
  ArrowDown:  { x: 0,  y:  1 },
  ArrowLeft:  { x: -1, y:  0 },
  ArrowRight: { x: 1,  y:  0 },
  w: { x: 0, y: -1 }, a: { x: -1, y: 0 },
  s: { x: 0, y: 1  }, d: { x: 1,  y: 0 },
};

function randomFood(snake = []) {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID),
    };
  } while (snake.some((s) => s.x === pos.x && s.y === pos.y));
  return pos;
}

const INIT_SNAKE = [{ x: 9, y: 9 }, { x: 8, y: 9 }, { x: 7, y: 9 }];

export default function Snake() {
  const [snake, setSnake]         = useState(INIT_SNAKE);
  const [food, setFood]           = useState(() => randomFood(INIT_SNAKE));
  const [dir, setDir]             = useState({ x: 1, y: 0 });
  const [nextDir, setNextDir]     = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver]   = useState(false);
  const [started, setStarted]     = useState(false);
  const [score, setScore]         = useState(0);
  const [best, setBest]           = useState(() => {
    try { return parseInt(localStorage.getItem("snakeBest") || "0"); } catch { return 0; }
  });
  const [speed, setSpeed]         = useState("Normal");
  const [foodAnim, setFoodAnim]   = useState(null); // {x,y} flash on eat
  const [paused, setPaused]       = useState(false);

  const snakeRef   = useRef(snake);
  const dirRef     = useRef(dir);
  const nextDirRef = useRef(nextDir);
  const foodRef    = useRef(food);
  const gameOverRef= useRef(gameOver);
  const pausedRef  = useRef(paused);
  const startedRef = useRef(started);

  snakeRef.current   = snake;
  dirRef.current     = dir;
  nextDirRef.current = nextDir;
  foodRef.current    = food;
  gameOverRef.current= gameOver;
  pausedRef.current  = paused;
  startedRef.current = started;

  // ── Arrow key fix: prevent page scroll ──────────────────────────────────
  useEffect(() => {
    const onKey = (e) => {
      // Block page scroll for arrow keys when game is focused
      if (["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key)) {
        e.preventDefault();
      }

      // Start on any arrow / wasd
      if (!startedRef.current && DIRS[e.key]) {
        setStarted(true);
      }

      // Pause toggle
      if (e.key === "p" || e.key === "P" || e.key === "Escape") {
        setPaused((p) => !p);
        return;
      }

      const newDir = DIRS[e.key];
      if (!newDir) return;

      const cur = dirRef.current;
      // Prevent reversing
      if (newDir.x === -cur.x && newDir.y === -cur.y) return;
      setNextDir(newDir);
    };

    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ── Game loop ────────────────────────────────────────────────────────────
  useEffect(() => {
    const tick = () => {
      if (gameOverRef.current || pausedRef.current || !startedRef.current) return;

      const cur   = nextDirRef.current;
      const body  = snakeRef.current;
      const head  = body[0];

      setDir(cur);

      const newHead = { x: head.x + cur.x, y: head.y + cur.y };

      // Wall collision
      if (newHead.x < 0 || newHead.y < 0 || newHead.x >= GRID || newHead.y >= GRID) {
        setGameOver(true);
        return;
      }
      // Self collision (skip tail since it moves)
      if (body.slice(0, -1).some((s) => s.x === newHead.x && s.y === newHead.y)) {
        setGameOver(true);
        return;
      }

      const ate = newHead.x === foodRef.current.x && newHead.y === foodRef.current.y;
      const newSnake = ate ? [newHead, ...body] : [newHead, ...body.slice(0, -1)];

      if (ate) {
        const newFood = randomFood(newSnake);
        setFood(newFood);
        setFoodAnim({ x: foodRef.current.x, y: foodRef.current.y });
        setTimeout(() => setFoodAnim(null), 400);
        setScore((s) => {
          const next = s + 10;
          setBest((b) => {
            const nb = Math.max(b, next);
            try { localStorage.setItem("snakeBest", String(nb)); } catch {}
            return nb;
          });
          return next;
        });
      }

      setSnake(newSnake);
    };

    const id = setInterval(tick, SPEEDS[speed]);
    return () => clearInterval(id);
  }, [speed]);

  // ── Mobile D-pad ─────────────────────────────────────────────────────────
  const swipe = useCallback((key) => {
    if (!started) setStarted(true);
    const newDir = DIRS[key];
    if (!newDir) return;
    const cur = dirRef.current;
    if (newDir.x === -cur.x && newDir.y === -cur.y) return;
    setNextDir(newDir);
  }, [started]);

  function reset() {
    const s = INIT_SNAKE;
    setSnake(s);
    setFood(randomFood(s));
    setDir({ x: 1, y: 0 });
    setNextDir({ x: 1, y: 0 });
    setGameOver(false);
    setStarted(false);
    setPaused(false);
    setScore(0);
    setFoodAnim(null);
  }

  // Snake head direction angle
  const headAngle = dir.x === 1 ? 0 : dir.x === -1 ? 180 : dir.y === -1 ? 270 : 90;

  // Precompute sets for O(1) lookup
  const snakeSet  = new Set(snake.map((s) => `${s.x},${s.y}`));
  const isHead    = (x, y) => snake[0].x === x && snake[0].y === y;
  const isTail    = (x, y) => snake[snake.length - 1].x === x && snake[snake.length - 1].y === y;
  const segIndex  = (x, y) => snake.findIndex((s) => s.x === x && s.y === y);

  const CELL = 22; // px per cell

  return (
    <div className="flex flex-col items-center gap-3 select-none w-full max-w-sm mx-auto">

      {/* Score bar */}
      <div className="w-full flex items-center justify-between px-1">
        <div className="text-center">
          <div className="text-2xl font-black text-gray-900 dark:text-white">{score}</div>
          <div className="text-xs text-gray-400 dark:text-white/40 uppercase tracking-wider">Score</div>
        </div>
        <div className="flex gap-2">
          {Object.keys(SPEEDS).map((s) => (
            <button
              key={s}
              onClick={() => !started && setSpeed(s)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all
                ${speed === s
                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                  : "bg-gray-100 dark:bg-white/8 text-gray-500 dark:text-white/40 border border-gray-200 dark:border-white/10"
                } ${started ? "opacity-40 cursor-not-allowed" : "hover:scale-105"}`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="text-center">
          <div className="text-2xl font-black text-yellow-500">{best}</div>
          <div className="text-xs text-gray-400 dark:text-white/40 uppercase tracking-wider">Best</div>
        </div>
      </div>

      {/* Game board */}
      <div
        className="relative rounded-2xl overflow-hidden border-2 border-gray-200 dark:border-white/10
          bg-[#0d1117] shadow-xl shadow-black/20"
        style={{ width: GRID * CELL, height: GRID * CELL }}
        tabIndex={0}
      >
        {/* Grid lines */}
        <svg
          className="absolute inset-0 opacity-[0.07]"
          width={GRID * CELL} height={GRID * CELL}
        >
          {Array.from({ length: GRID + 1 }).map((_, i) => (
            <g key={i}>
              <line x1={i * CELL} y1={0} x2={i * CELL} y2={GRID * CELL} stroke="white" strokeWidth="0.5" />
              <line x1={0} y1={i * CELL} x2={GRID * CELL} y2={i * CELL} stroke="white" strokeWidth="0.5" />
            </g>
          ))}
        </svg>

        {/* Snake & food rendering with canvas-like divs */}
        {Array.from({ length: GRID * GRID }).map((_, idx) => {
          const x = idx % GRID;
          const y = Math.floor(idx / GRID);
          const key = `${x},${y}`;
          const inSnake = snakeSet.has(key);
          const head = isHead(x, y);
          const tail = isTail(x, y);
          const si   = inSnake ? segIndex(x, y) : -1;
          const isFood = food.x === x && food.y === y;
          const isEatFlash = foodAnim?.x === x && foodAnim?.y === y;

          if (!inSnake && !isFood && !isEatFlash) return null;

          return (
            <div
              key={key}
              className="absolute"
              style={{
                left: x * CELL,
                top: y * CELL,
                width: CELL,
                height: CELL,
                padding: 2,
              }}
            >
              {isFood && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  className="w-full h-full rounded-full bg-red-400 shadow-lg shadow-red-500/60 flex items-center justify-center text-xs"
                  style={{ fontSize: CELL * 0.55 }}
                >
                  🍎
                </motion.div>
              )}
              {isEatFlash && (
                <motion.div
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  className="w-full h-full rounded-full bg-yellow-400 absolute inset-0"
                />
              )}
              {inSnake && (
                <div
                  className={`w-full h-full rounded-md transition-colors duration-100
                    ${head
                      ? "bg-emerald-400 shadow-lg shadow-emerald-400/50"
                      : tail
                      ? "bg-emerald-700"
                      : "bg-emerald-500"
                    }`}
                  style={{
                    opacity: head ? 1 : 0.6 + (0.4 * (1 - si / snake.length)),
                    boxShadow: head ? "0 0 10px rgba(52,211,153,0.6)" : undefined,
                  }}
                >
                  {head && (
                    <div
                      className="w-full h-full flex items-center justify-center text-xs font-black text-emerald-900"
                      style={{ transform: `rotate(${headAngle}deg)`, fontSize: CELL * 0.5 }}
                    >
                      ▶
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Start overlay */}
        <AnimatePresence>
          {!started && !gameOver && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center
                bg-black/70 backdrop-blur-sm"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
                className="text-5xl mb-4"
              >
                🐍
              </motion.div>
              <p className="text-white font-bold text-lg mb-1">Snake</p>
              <p className="text-white/50 text-sm mb-5">Use arrow keys or WASD</p>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setStarted(true)}
                className="px-6 py-2.5 rounded-xl font-bold text-white
                  bg-gradient-to-r from-emerald-500 to-green-600
                  shadow-lg shadow-emerald-500/40"
              >
                Start Game ▶
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pause overlay */}
        <AnimatePresence>
          {paused && !gameOver && started && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm"
            >
              <p className="text-white text-3xl font-black mb-2">⏸ Paused</p>
              <p className="text-white/50 text-sm">Press P or Esc to resume</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Game over overlay */}
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 backdrop-blur-sm"
            >
              <motion.p
                initial={{ scale: 0.5 }} animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-5xl mb-3"
              >
                💀
              </motion.p>
              <p className="text-white font-black text-xl mb-1">Game Over!</p>
              <p className="text-white/60 text-sm mb-1">Score: <span className="text-emerald-400 font-bold">{score}</span></p>
              {score === best && score > 0 && (
                <p className="text-yellow-400 text-xs font-semibold mb-3">🏆 New Best!</p>
              )}
              <motion.button
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                onClick={reset}
                className="mt-3 px-6 py-2.5 rounded-xl font-bold text-white
                  bg-gradient-to-r from-emerald-500 to-green-600
                  shadow-lg shadow-emerald-500/40"
              >
                Play Again
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile D-pad */}
      <div className="grid grid-cols-3 gap-1.5 mt-1">
        {[
          [null, "ArrowUp", null],
          ["ArrowLeft", null, "ArrowRight"],
          [null, "ArrowDown", null],
        ].map((row, ri) =>
          row.map((key, ci) => (
            <motion.button
              key={`${ri}-${ci}`}
              onClick={() => key && swipe(key)}
              whileHover={key ? { scale: 1.1 } : {}}
              whileTap={key ? { scale: 0.88 } : {}}
              className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold
                ${key
                  ? "bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-white/70 hover:bg-gray-200 dark:hover:bg-white/20 active:bg-emerald-500/30 transition-all cursor-pointer shadow-sm"
                  : "pointer-events-none opacity-0"
                }`}
            >
              {key === "ArrowUp" && "↑"}
              {key === "ArrowDown" && "↓"}
              {key === "ArrowLeft" && "←"}
              {key === "ArrowRight" && "→"}
            </motion.button>
          ))
        )}
      </div>

      {/* Hint */}
      <p className="text-xs text-gray-400 dark:text-white/25 mt-1">
        Arrow / WASD to move · P to pause
      </p>
    </div>
  );
}