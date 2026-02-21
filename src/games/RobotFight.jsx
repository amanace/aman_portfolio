import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── Constants ────────────────────────────────────────────────────────────────
const MAX_HP = 100;
const MAX_SHIELD = 40;

const ABILITIES = [
  {
    id: "shoot",
    label: "🔫 Shoot",
    desc: "6–18 damage",
    color: "from-red-500 to-orange-500",
    shadow: "shadow-red-500/40",
    cooldown: 0,
    fn: () => ({ dmg: rand(6, 18), heal: 0, shield: 0, label: "SHOT" }),
  },
  {
    id: "snipe",
    label: "🎯 Snipe",
    desc: "20–32 dmg, 2 turns cd",
    color: "from-purple-500 to-violet-600",
    shadow: "shadow-purple-500/40",
    cooldown: 2,
    fn: () => ({ dmg: rand(20, 32), heal: 0, shield: 0, label: "SNIPE!" }),
  },
  {
    id: "heal",
    label: "💊 Repair",
    desc: "Heal 12–22 HP",
    color: "from-green-500 to-emerald-600",
    shadow: "shadow-green-500/40",
    cooldown: 2,
    fn: () => ({ dmg: 0, heal: rand(12, 22), shield: 0, label: "REPAIR" }),
  },
  {
    id: "shield",
    label: "🛡️ Shield",
    desc: "Block 20–40 next dmg",
    color: "from-blue-500 to-cyan-600",
    shadow: "shadow-blue-500/40",
    cooldown: 3,
    fn: () => ({ dmg: 0, heal: 0, shield: rand(20, MAX_SHIELD), label: "SHIELD" }),
  },
];

function rand(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

const initState = () => ({
  hp: MAX_HP, shield: 0,
  cds: Object.fromEntries(ABILITIES.map((a) => [a.id, 0])),
});

// ── Robot SVG ────────────────────────────────────────────────────────────────
function Robot({ color = "#a855f7", flip = false, hit = false, dead = false, shielded = false }) {
  return (
    <motion.div
      animate={hit ? { x: flip ? [0, -12, 0] : [0, 12, 0] } : dead ? { rotate: [0, flip ? 90 : -90] } : {}}
      transition={{ duration: 0.25 }}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
      className="relative"
    >
      {shielded && (
        <motion.div
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.06, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute inset-0 rounded-full border-2 border-cyan-400 bg-cyan-400/10 pointer-events-none"
          style={{ margin: -8 }}
        />
      )}
      <svg width="72" height="90" viewBox="0 0 72 90" fill="none">
        {/* Antenna */}
        <line x1="36" y1="4" x2="36" y2="14" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="36" cy="3" r="3" fill={color} />
        {/* Head */}
        <rect x="14" y="14" width="44" height="30" rx="8" fill={color} opacity={dead ? 0.5 : 1} />
        {/* Eyes */}
        <circle cx="26" cy="28" r="5" fill="white" />
        <circle cx="46" cy="28" r="5" fill="white" />
        <circle cx={dead ? 26 : 27} cy={dead ? 30 : 28} r="2.5" fill={dead ? "#888" : "#111"} />
        <circle cx={dead ? 46 : 47} cy={dead ? 30 : 28} r="2.5" fill={dead ? "#888" : "#111"} />
        {dead && (
          <>
            <line x1="22" y1="24" x2="30" y2="32" stroke="#555" strokeWidth="2" />
            <line x1="30" y1="24" x2="22" y2="32" stroke="#555" strokeWidth="2" />
            <line x1="42" y1="24" x2="50" y2="32" stroke="#555" strokeWidth="2" />
            <line x1="50" y1="24" x2="42" y2="32" stroke="#555" strokeWidth="2" />
          </>
        )}
        {/* Mouth */}
        <rect x="22" y="37" width="28" height="4" rx="2" fill="white" opacity="0.4" />
        {/* Body */}
        <rect x="12" y="47" width="48" height="30" rx="6" fill={color} opacity={dead ? 0.4 : 0.85} />
        {/* Chest panel */}
        <rect x="22" y="53" width="28" height="16" rx="4" fill="white" opacity="0.15" />
        <circle cx="30" cy="61" r="3" fill="white" opacity="0.5" />
        <circle cx="42" cy="61" r="3" fill="white" opacity="0.5" />
        {/* Arms */}
        <rect x="0" y="47" width="10" height="24" rx="5" fill={color} opacity={dead ? 0.4 : 0.8} />
        <rect x="62" y="47" width="10" height="24" rx="5" fill={color} opacity={dead ? 0.4 : 0.8} />
        {/* Gun on right arm */}
        <rect x="64" y="65" width="16" height="6" rx="3" fill={color} opacity={dead ? 0.3 : 1} />
        {/* Legs */}
        <rect x="16" y="78" width="16" height="12" rx="5" fill={color} opacity={dead ? 0.4 : 0.75} />
        <rect x="40" y="78" width="16" height="12" rx="5" fill={color} opacity={dead ? 0.4 : 0.75} />
      </svg>
    </motion.div>
  );
}

// ── HP Bar ────────────────────────────────────────────────────────────────────
function HpBar({ hp, shield, color }) {
  const pct = (hp / MAX_HP) * 100;
  const shPct = Math.min((shield / MAX_SHIELD) * 100, 100);
  const barColor = hp > 60 ? "#22c55e" : hp > 30 ? "#f59e0b" : "#ef4444";
  return (
    <div className="w-full space-y-1">
      <div className="flex justify-between text-xs font-semibold text-white/80">
        <span>{hp} HP</span>
        {shield > 0 && <span className="text-cyan-400">🛡 {shield}</span>}
      </div>
      <div className="h-3 rounded-full bg-white/10 overflow-hidden relative">
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="h-full rounded-full"
          style={{ background: barColor }}
        />
      </div>
      {shield > 0 && (
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            animate={{ width: `${shPct}%` }}
            transition={{ type: "spring", stiffness: 120 }}
            className="h-full rounded-full bg-cyan-400"
          />
        </div>
      )}
    </div>
  );
}

// ── Floating damage number ─────────────────────────────────────────────────
function FloatLabel({ text, color, side }) {
  return (
    <motion.div
      initial={{ y: 0, opacity: 1, scale: 0.8 }}
      animate={{ y: -52, opacity: 0, scale: 1.2 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className={`absolute top-0 ${side === "left" ? "left-2" : "right-2"} pointer-events-none font-black text-lg z-20`}
      style={{ color }}
    >
      {text}
    </motion.div>
  );
}

// ── Bullet ────────────────────────────────────────────────────────────────────
function Bullet({ from }) {
  return (
    <motion.div
      initial={{ x: from === "left" ? 60 : 260, y: 40, opacity: 1 }}
      animate={{ x: from === "left" ? 260 : 60, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeIn" }}
      className="absolute top-1/2 -translate-y-1/2 w-4 h-2 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/80 pointer-events-none z-10"
    />
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function RobotFight() {
  const [p1, setP1] = useState(initState);
  const [p2, setP2] = useState(initState);
  const [vsAI, setVsAI] = useState(true);
  const [turn, setTurn] = useState("P1");
  const [logs, setLogs] = useState([]);
  const [floats, setFloats] = useState([]);   // [{id,text,color,side}]
  const [bullet, setBullet] = useState(null); // "left"|"right"|null
  const [hitSide, setHitSide] = useState(null);
  const [animLock, setAnimLock] = useState(false);
  const logRef = useRef(null);
  const floatId = useRef(0);

  const isOver = p1.hp === 0 || p2.hp === 0;
  const winner = p1.hp === 0 ? (vsAI ? "🤖 AI" : "⚡ P2") : "⚡ You";

  function addFloat(text, color, side) {
    const id = ++floatId.current;
    setFloats((f) => [...f, { id, text, color, side }]);
    setTimeout(() => setFloats((f) => f.filter((x) => x.id !== id)), 1000);
  }

  function addLog(msg) {
    setLogs((l) => [msg, ...l].slice(0, 6));
  }

  function applyAction(ability, actor) {
    // actor = "P1" acts on P2, "P2" acts on P1
    const { dmg, heal, shield, label } = ability.fn();
    const isP1Acting = actor === "P1";

    if (dmg > 0) {
      const bulletFrom = isP1Acting ? "left" : "right";
      const hitTarget  = isP1Acting ? "right" : "left";
      setBullet(bulletFrom);
      setTimeout(() => {
        setBullet(null);
        setHitSide(hitTarget);
        setTimeout(() => setHitSide(null), 300);

        if (isP1Acting) {
          setP2((prev) => {
            const absorbed = Math.min(prev.shield, dmg);
            const real = dmg - absorbed;
            const newShield = Math.max(0, prev.shield - absorbed);
            const newHp = Math.max(0, prev.hp - real);
            addFloat(absorbed > 0 ? `🛡 -${real}` : `-${real}`, "#f87171", "right");
            addLog(`⚡ You → ${label} → ${vsAI ? "AI" : "P2"} for ${real} dmg${absorbed ? ` (${absorbed} blocked)` : ""}`);
            return { ...prev, hp: newHp, shield: newShield };
          });
        } else {
          setP1((prev) => {
            const absorbed = Math.min(prev.shield, dmg);
            const real = dmg - absorbed;
            const newShield = Math.max(0, prev.shield - absorbed);
            const newHp = Math.max(0, prev.hp - real);
            addFloat(absorbed > 0 ? `🛡 -${real}` : `-${real}`, "#f87171", "left");
            addLog(`🤖 ${vsAI ? "AI" : "P2"} → ${label} → You for ${real} dmg${absorbed ? ` (${absorbed} blocked)` : ""}`);
            return { ...prev, hp: newHp, shield: newShield };
          });
        }
      }, 320);
    } else if (heal > 0) {
      if (isP1Acting) {
        setP1((prev) => {
          const newHp = Math.min(MAX_HP, prev.hp + heal);
          addFloat(`+${newHp - prev.hp}`, "#4ade80", "left");
          addLog(`⚡ You → REPAIR +${newHp - prev.hp} HP`);
          return { ...prev, hp: newHp };
        });
      } else {
        setP2((prev) => {
          const newHp = Math.min(MAX_HP, prev.hp + heal);
          addFloat(`+${newHp - prev.hp}`, "#4ade80", "right");
          addLog(`🤖 ${vsAI ? "AI" : "P2"} → REPAIR +${newHp - prev.hp} HP`);
          return { ...prev, hp: newHp };
        });
      }
    } else if (shield > 0) {
      if (isP1Acting) {
        setP1((prev) => {
          addFloat(`🛡+${shield}`, "#67e8f9", "left");
          addLog(`⚡ You → SHIELD +${shield}`);
          return { ...prev, shield };
        });
      } else {
        setP2((prev) => {
          addFloat(`🛡+${shield}`, "#67e8f9", "right");
          addLog(`🤖 ${vsAI ? "AI" : "P2"} → SHIELD +${shield}`);
          return { ...prev, shield };
        });
      }
    }
  }

  function tickCooldowns(setter) {
    setter((prev) => ({
      ...prev,
      cds: Object.fromEntries(
        Object.entries(prev.cds).map(([k, v]) => [k, Math.max(0, v - 1)])
      ),
    }));
  }

  function doAction(ability, actor) {
    if (isOver || animLock) return;
    const setter = actor === "P1" ? setP1 : setP2;
    if ((actor === "P1" ? p1 : p2).cds[ability.id] > 0) return;

    setAnimLock(true);
    setter((prev) => ({
      ...prev,
      cds: { ...prev.cds, [ability.id]: ability.cooldown },
    }));
    applyAction(ability, actor);
    tickCooldowns(actor === "P1" ? setP2 : setP1); // tick opponent cds too for fairness

    setTimeout(() => {
      setTurn(actor === "P1" ? "P2" : "P1");
      setAnimLock(false);
    }, ability.id === "shoot" || ability.id === "snipe" ? 650 : 300);
  }

  // AI turn
  useEffect(() => {
    if (!vsAI || isOver || turn !== "P2" || animLock) return;
    const delay = rand(600, 1000);
    const id = setTimeout(() => {
      // AI picks: prefer snipe if available, heal if low, shield if low+no shield
      const avail = ABILITIES.filter((a) => p2.cds[a.id] === 0);
      let pick = avail.find((a) => a.id === "snipe");
      if (!pick && p2.hp < 35 && avail.find((a) => a.id === "heal")) pick = avail.find((a) => a.id === "heal");
      if (!pick && p2.hp < 50 && p2.shield === 0 && avail.find((a) => a.id === "shield")) pick = avail.find((a) => a.id === "shield");
      if (!pick) pick = avail.find((a) => a.id === "shoot") || avail[0];
      if (pick) doAction(pick, "P2");
    }, delay);
    return () => clearTimeout(id);
  }, [turn, vsAI, isOver, animLock]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = 0;
  }, [logs]);

  function reset() {
    setP1(initState());
    setP2(initState());
    setTurn("P1");
    setLogs([]);
    setFloats([]);
    setBullet(null);
    setHitSide(null);
    setAnimLock(false);
  }

  return (
    <div className="w-full max-w-sm mx-auto space-y-4 select-none">

      {/* Mode toggle */}
      <div className="flex justify-center gap-2">
        {["Vs Computer", "2 Players"].map((label, i) => {
          const active = i === 0 ? vsAI : !vsAI;
          return (
            <motion.button
              key={label}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setVsAI(i === 0); reset(); }}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all
                ${active
                  ? "bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-md shadow-purple-500/30"
                  : "bg-white/10 border border-white/15 text-white/50 hover:bg-white/15"}`}
            >
              {label}
            </motion.button>
          );
        })}
      </div>

      {/* Arena */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a1030] to-[#0d0818] border border-white/10 shadow-2xl">
        {/* Stars bg */}
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-purple-900/50 to-transparent" />

        <div className="relative flex justify-between items-end px-6 pt-6 pb-4">
          {/* Player 1 */}
          <div className="flex flex-col items-center gap-1">
            <div className="text-xs font-bold text-purple-300 mb-1">⚡ YOU</div>
            <div className="relative">
              <Robot
                color="#a855f7"
                hit={hitSide === "left"}
                dead={p1.hp === 0}
                shielded={p1.shield > 0}
              />
              {floats.filter((f) => f.side === "left").map((f) => (
                <FloatLabel key={f.id} text={f.text} color={f.color} side="left" />
              ))}
            </div>
          </div>

          {/* VS + bullet */}
          <div className="relative flex-1 flex items-center justify-center h-16">
            {bullet && <Bullet from={bullet} />}
            <span className="text-white/20 font-black text-2xl">VS</span>
          </div>

          {/* Player 2 / AI */}
          <div className="flex flex-col items-center gap-1">
            <div className="text-xs font-bold text-red-300 mb-1">🤖 {vsAI ? "AI" : "P2"}</div>
            <div className="relative">
              <Robot
                color="#ef4444"
                flip
                hit={hitSide === "right"}
                dead={p2.hp === 0}
                shielded={p2.shield > 0}
              />
              {floats.filter((f) => f.side === "right").map((f) => (
                <FloatLabel key={f.id} text={f.text} color={f.color} side="right" />
              ))}
            </div>
          </div>
        </div>

        {/* HP bars */}
        <div className="px-4 pb-4 grid grid-cols-2 gap-4">
          <HpBar hp={p1.hp} shield={p1.shield} color="purple" />
          <HpBar hp={p2.hp} shield={p2.shield} color="red" />
        </div>

        {/* Win overlay */}
        <AnimatePresence>
          {isOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.5, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-center"
              >
                <div className="text-5xl mb-2">🏆</div>
                <p className="text-2xl font-black text-white mb-1">{winner} Wins!</p>
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={reset}
                  className="mt-4 px-6 py-2.5 rounded-xl font-bold text-white
                    bg-gradient-to-r from-purple-500 to-violet-600
                    shadow-lg shadow-purple-500/40"
                >
                  Rematch 🔄
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Turn indicator */}
      {!isOver && (
        <div className="flex justify-center">
          <motion.div
            key={turn}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold
              ${turn === "P1"
                ? "bg-purple-500/20 border border-purple-500/40 text-purple-300"
                : "bg-red-500/20 border border-red-500/40 text-red-300"}`}
          >
            {turn === "P1" ? "⚡ Your Turn" : vsAI ? "🤖 AI Thinking..." : "⚡ P2 Turn"}
          </motion.div>
        </div>
      )}

      {/* Action buttons — P1 */}
      {!isOver && turn === "P1" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-2"
        >
          {ABILITIES.map((ab) => {
            const cd = p1.cds[ab.id];
            return (
              <motion.button
                key={ab.id}
                onClick={() => doAction(ab, "P1")}
                disabled={cd > 0 || animLock}
                whileHover={cd === 0 ? { scale: 1.04, y: -1 } : {}}
                whileTap={cd === 0 ? { scale: 0.95 } : {}}
                className={`relative py-2.5 px-3 rounded-xl text-left transition-all
                  ${cd > 0 || animLock
                    ? "opacity-40 cursor-not-allowed bg-white/5 border border-white/10"
                    : `bg-gradient-to-r ${ab.color} shadow-md ${ab.shadow} hover:shadow-lg border border-white/10`}`}
              >
                <div className="text-sm font-bold text-white">{ab.label}</div>
                <div className="text-xs text-white/60">{ab.desc}</div>
                {cd > 0 && (
                  <div className="absolute top-1.5 right-2 text-xs font-black text-white/50">
                    {cd}⏳
                  </div>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      )}

      {/* P2 buttons in 2P mode */}
      {!isOver && !vsAI && turn === "P2" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-2"
        >
          {ABILITIES.map((ab) => {
            const cd = p2.cds[ab.id];
            return (
              <motion.button
                key={ab.id}
                onClick={() => doAction(ab, "P2")}
                disabled={cd > 0 || animLock}
                whileHover={cd === 0 ? { scale: 1.04, y: -1 } : {}}
                whileTap={cd === 0 ? { scale: 0.95 } : {}}
                className={`relative py-2.5 px-3 rounded-xl text-left transition-all
                  ${cd > 0 || animLock
                    ? "opacity-40 cursor-not-allowed bg-white/5 border border-white/10"
                    : `bg-gradient-to-r ${ab.color} shadow-md ${ab.shadow} hover:shadow-lg border border-white/10`}`}
              >
                <div className="text-sm font-bold text-white">{ab.label}</div>
                <div className="text-xs text-white/60">{ab.desc}</div>
                {cd > 0 && (
                  <div className="absolute top-1.5 right-2 text-xs font-black text-white/50">
                    {cd}⏳
                  </div>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      )}

      {/* Battle log */}
      <div
        ref={logRef}
        className="rounded-xl bg-black/30 border border-white/8 px-3 py-2 space-y-1 max-h-28 overflow-y-auto"
      >
        {logs.length === 0 ? (
          <p className="text-xs text-white/25 text-center py-2">Battle log will appear here...</p>
        ) : (
          logs.map((l, i) => (
            <motion.p
              key={i}
              initial={i === 0 ? { opacity: 0, x: -8 } : {}}
              animate={{ opacity: 1, x: 0 }}
              className={`text-xs font-medium ${i === 0 ? "text-white/90" : "text-white/35"}`}
            >
              {l}
            </motion.p>
          ))
        )}
      </div>
    </div>
  );
}