import { motion } from "framer-motion";

const categories = [
  {
    title: "Frontend",
    icon: "🎨",
    color: "from-blue-500/20 to-cyan-500/20 dark:from-blue-500/15 dark:to-cyan-500/15",
    border: "border-blue-300/50 dark:border-blue-500/30",
    accent: "text-blue-600 dark:text-blue-400",
    items: ["React", "Tailwind CSS", "Framer Motion", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Backend",
    icon: "⚙️",
    color: "from-purple-500/20 to-violet-500/20 dark:from-purple-500/15 dark:to-violet-500/15",
    border: "border-purple-300/50 dark:border-purple-500/30",
    accent: "text-purple-600 dark:text-purple-400",
    items: ["Java", "Spring Boot", "Kafka", "NATS", "REST APIs"],
  },
  {
    title: "Databases",
    icon: "🗄️",
    color: "from-emerald-500/20 to-green-500/20 dark:from-emerald-500/15 dark:to-green-500/15",
    border: "border-emerald-300/50 dark:border-emerald-500/30",
    accent: "text-emerald-600 dark:text-emerald-400",
    items: ["PostgreSQL", "Neo4j", "Redis"],
  },
  {
    title: "DevOps",
    icon: "🚀",
    color: "from-orange-500/20 to-amber-500/20 dark:from-orange-500/15 dark:to-amber-500/15",
    border: "border-orange-300/50 dark:border-orange-500/30",
    accent: "text-orange-600 dark:text-orange-400",
    items: ["Docker", "GitHub Actions", "Linux", "Nginx"],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300 } },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen py-28 px-6
      bg-gradient-to-br from-[#f8faff] via-[#f0f4ff] to-[#e8f0fe]
      dark:from-[#040608] dark:via-[#080d1a] dark:to-[#04070f]"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="absolute -top-20 -left-20 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, -90, 0] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl"
        />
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
            What I work with
          </span>
          <h2 className="mt-2 text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            Skills & Tech Stack
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 h-1 w-20 mx-auto rounded-full bg-gradient-to-r from-green-500 to-purple-500"
          />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`group rounded-2xl p-6 
              bg-gradient-to-br ${cat.color}
              border ${cat.border}
              backdrop-blur-xl shadow-xl
              hover:shadow-2xl transition-all duration-300`}
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="text-3xl mb-3 inline-block"
              >
                {cat.icon}
              </motion.div>

              <h3 className={`text-lg font-bold mb-4 ${cat.accent}`}>{cat.title}</h3>

              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {cat.items.map((tech) => (
                  <motion.span
                    key={tech}
                    variants={item}
                    whileHover={{ scale: 1.08, y: -1 }}
                    className="px-3 py-1.5 text-sm rounded-full cursor-default
                    bg-white/60 dark:bg-black/30
                    border border-white/80 dark:border-white/10
                    text-gray-700 dark:text-white/80
                    hover:bg-white/90 dark:hover:bg-white/15
                    transition-all duration-200 shadow-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              {/* Bottom accent line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + ci * 0.1 }}
                className={`mt-5 h-0.5 rounded-full bg-gradient-to-r ${cat.color.replace("/20", "/60").replace("/15", "/50")}`}
              />
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Technologies", value: "20+" },
            { label: "Projects Built", value: "10+" },
            { label: "Years Coding", value: "3+" },
            { label: "Commits", value: "500+" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05 }}
              className="text-center py-5 px-4 rounded-2xl
              bg-white/40 dark:bg-white/5
              border border-white/60 dark:border-white/10
              backdrop-blur-sm shadow-md"
            >
              <div className="text-3xl font-black bg-gradient-to-r from-green-500 to-purple-500 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 dark:text-white/50 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
