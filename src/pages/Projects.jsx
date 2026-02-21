import { motion } from "framer-motion";
import { projects } from "../data/projects";

const COLORS = [
  "from-blue-500/20 to-cyan-500/20 dark:from-blue-500/10 dark:to-cyan-500/10",
  "from-purple-500/20 to-violet-500/20 dark:from-purple-500/10 dark:to-violet-500/10",
  "from-emerald-500/20 to-green-500/20 dark:from-emerald-500/10 dark:to-green-500/10",
];

const GLOWS = [
  "group-hover:shadow-blue-500/20",
  "group-hover:shadow-purple-500/20",
  "group-hover:shadow-emerald-500/20",
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen py-28 px-6
      bg-gradient-to-br from-[#f8faff] via-[#f0f4ff] to-[#e8f0fe]
      dark:from-[#040608] dark:via-[#080d1a] dark:to-[#04070f]"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-purple-400/8 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm tracking-widest uppercase text-purple-600 dark:text-purple-400 font-semibold">
            What I've built
          </span>
          <h2 className="mt-2 text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            Projects
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 h-1 w-20 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
          />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative rounded-2xl backdrop-blur-xl
              bg-gradient-to-br ${COLORS[i % COLORS.length]}
              border border-white/60 dark:border-white/10
              p-7 shadow-xl ${GLOWS[i % GLOWS.length]}
              hover:shadow-2xl transition-all duration-300`}
            >
              {/* Animated top bar */}
              <motion.div
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-gradient-to-r from-purple-500 via-blue-500 to-emerald-500"
              />

              {/* Number */}
              <div className="text-5xl font-black text-gray-100 dark:text-white/5 absolute top-5 right-6 select-none">
                0{i + 1}
              </div>

              <div className="relative">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white pr-8">
                  {p.title}
                </h3>
                <p className="text-gray-600 dark:text-white/60 text-sm mb-5 leading-relaxed">
                  {p.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tech.map((t) => (
                    <motion.span
                      key={t}
                      whileHover={{ scale: 1.08 }}
                      className="px-2.5 py-1 text-xs rounded-full
                      bg-white/60 dark:bg-black/30
                      border border-white/80 dark:border-white/10
                      text-gray-700 dark:text-white/70 shadow-sm"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>

                {/* GitHub Button */}
                <motion.a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 4 }}
                  className="inline-flex items-center gap-2 text-sm font-semibold
                  text-purple-600 dark:text-purple-400
                  hover:text-purple-700 dark:hover:text-purple-300 transition"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  View on GitHub →
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="https://github.com/your-username"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold
            bg-gray-900 dark:bg-white/10 text-white dark:text-white
            border border-gray-800 dark:border-white/20
            hover:bg-gray-800 dark:hover:bg-white/15
            shadow-lg transition-all duration-300"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
