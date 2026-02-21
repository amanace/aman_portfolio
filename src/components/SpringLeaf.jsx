// src/components/SpringLeaf.jsx
import { motion } from "framer-motion";

export default function SpringLeaf({ className = "", veinOffset = 0 }) {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Leaf body: green in light, purple in dark */}
      <path
        d="M100 10 C 160 40, 180 120, 100 190 C 20 120, 40 40, 100 10 Z"
        className="fill-green-500 dark:fill-purple-600"
      />

      {/* Middle vein: white in light, purple in dark */}
      <motion.path
        d="M100 20 L100 180"
        className="stroke-white dark:stroke-purple-400"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        style={{
          strokeDasharray: 200,
          strokeDashoffset: veinOffset,
        }}
      />

      {/* Sub veins: softer white / purple */}
      <motion.path
        d="M100 50 C 80 60, 70 75, 60 90"
        className="stroke-white/70 dark:stroke-purple-300/70"
        strokeWidth="2"
        fill="none"
        style={{
          strokeDasharray: 120,
          strokeDashoffset: veinOffset * 0.6,
        }}
      />
      <motion.path
        d="M100 80 C 120 95, 130 110, 140 125"
        className="stroke-white/70 dark:stroke-purple-300/70"
        strokeWidth="2"
        fill="none"
        style={{
          strokeDasharray: 120,
          strokeDashoffset: veinOffset * 0.6,
        }}
      />
    </svg>
  );
}