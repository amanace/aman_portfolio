import { motion } from "framer-motion";

export default function SectionTitle({ children }) {
  return (
    <div className="relative inline-block mb-12">
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-3xl md:text-4xl font-semibold text-center 
        text-gray-900 dark:text-white"
      >
        {children}
      </motion.h2>

      {/* SVG underline path animation */}
      <svg
        viewBox="0 0 200 20"
        className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-40 md:w-52"
      >
        <motion.path
          d="M10 10 Q 100 20 190 10"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}