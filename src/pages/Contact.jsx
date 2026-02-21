import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/*
  ── Your own email server ──────────────────────────────────────────
  In your portfolio root, create a  .env  file:

    VITE_EMAIL_SERVER_URL=http://localhost:3001

  When deployed, change it to your server's real URL:

    VITE_EMAIL_SERVER_URL=https://your-server.up.railway.app

  See email-server/README.md for full setup.
  ──────────────────────────────────────────────────────────────────
*/
const SERVER_URL = import.meta.env.VITE_EMAIL_SERVER_URL || "http://localhost:3001";

export default function Contact() {
  const [sent, setSent]       = useState(false);
  const [focused, setFocused] = useState(null);
  const [sending, setSending] = useState(false);
  const [error, setError]     = useState(null);
  const [form, setForm]       = useState({ name: "", email: "", subject: "", message: "" });

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      const res = await fetch(`${SERVER_URL}/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setSent(true);
    } catch (err) {
      setError(err.message || "Failed to send. Please email me directly.");
    } finally {
      setSending(false);
    }
  }

  function resetForm() {
    setForm({ name: "", email: "", subject: "", message: "" });
    setSent(false);
    setError(null);
  }

  const inputBase =
    "w-full text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 " +
    "border-2 rounded-xl px-4 py-3.5 outline-none transition-all duration-300 bg-white/60 dark:bg-black/30 ";

  const inputClass = (name) =>
    inputBase +
    (focused === name
      ? "border-purple-500 dark:border-purple-400 shadow-lg shadow-purple-500/10"
      : "border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20");

  return (
    <section
      id="contact"
      className="relative min-h-screen py-28 px-6 flex items-center
      bg-gradient-to-br from-[#f8faff] via-[#f0f4ff] to-[#e8f0fe]
      dark:from-[#040608] dark:via-[#080d1a] dark:to-[#04070f]"
    >
      {/* Bg orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-64 h-64 bg-purple-400/10 dark:bg-purple-500/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-20 left-20 w-72 h-72 bg-blue-400/10 dark:bg-blue-500/15 rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-2xl mx-auto w-full">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-sm tracking-widest uppercase text-purple-600 dark:text-purple-400 font-semibold">
            Get in touch
          </span>
          <h2 className="mt-2 text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            Contact Me
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 h-1 w-20 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
          />
          <p className="mt-4 text-gray-500 dark:text-white/50">
            Got a project in mind? I'd love to hear from you.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl backdrop-blur-2xl
          bg-white/40 dark:bg-white/5
          border border-white/70 dark:border-white/10
          shadow-[0_8px_60px_rgba(100,80,255,0.12)]
          p-8 md:p-10"
        >
          <AnimatePresence mode="wait">

            {/* ── Form ─────────────────────────────────────────── */}
            {!sent ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    className={inputClass("name")}
                  />
                  <input
                    required
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    className={inputClass("email")}
                  />
                </div>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Subject (optional)"
                  onFocus={() => setFocused("subject")}
                  onBlur={() => setFocused(null)}
                  className={inputClass("subject")}
                />
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows={5}
                  onFocus={() => setFocused("msg")}
                  onBlur={() => setFocused(null)}
                  className={inputClass("msg") + " resize-none"}
                />

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-500 dark:text-red-400 text-sm px-1"
                    >
                      ⚠️ {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={!sending ? { scale: 1.02, y: -2 } : {}}
                  whileTap={!sending ? { scale: 0.97 } : {}}
                  className={`w-full py-4 rounded-2xl font-bold text-white text-lg
                  bg-gradient-to-r from-purple-600 to-violet-600
                  shadow-lg shadow-purple-500/30 transition-all duration-300
                  ${sending ? "opacity-80 cursor-not-allowed" : "hover:from-purple-500 hover:to-violet-500 hover:shadow-xl hover:shadow-purple-500/40"}`}
                >
                  <AnimatePresence mode="wait">
                    {sending ? (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                          className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Sending...
                      </motion.span>
                    ) : (
                      <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        Send Message 🚀
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </motion.form>

            ) : (

              /* ── Success ───────────────────────────────────── */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-10"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.1 }}
                  className="w-20 h-20 mx-auto mb-5 rounded-full
                  bg-gradient-to-br from-green-400 to-emerald-500
                  shadow-lg shadow-green-500/40
                  flex items-center justify-center text-white text-4xl font-black"
                >
                  ✓
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="text-2xl font-black text-gray-900 dark:text-white mb-2"
                >
                  Message Sent!
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="text-gray-500 dark:text-white/50 mb-2"
                >
                  Thanks for reaching out. I'll get back to you soon.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  className="text-gray-400 dark:text-white/30 text-sm mb-8"
                >
                  Check your inbox — a confirmation was sent to you too.
                </motion.p>

                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  onClick={resetForm}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl font-semibold
                  bg-white/70 dark:bg-white/10
                  border-2 border-gray-200 dark:border-white/15
                  text-gray-700 dark:text-white/80
                  hover:bg-white dark:hover:bg-white/20
                  hover:border-purple-300 dark:hover:border-purple-500/40
                  hover:text-purple-600 dark:hover:text-purple-300
                  transition-all duration-300 shadow-sm"
                >
                  ✉️ Send Another Message
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex justify-center gap-4 flex-wrap"
        >
          {[
            { label: "GitHub",   icon: "⌨️", href: "https://github.com/amanace" },
            { label: "LinkedIn", icon: "💼", href: "https://www.linkedin.com/in/amankumar-ace/" },
            { label: "Email",    icon: "📧", href: "mailto:aman.ace0701@gmail.com" },
          ].map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium
              bg-white/50 dark:bg-white/8
              border border-white/70 dark:border-white/10
              text-gray-700 dark:text-white/70
              hover:bg-white/80 dark:hover:bg-white/15
              hover:text-purple-600 dark:hover:text-purple-400
              transition-all duration-300 shadow-sm"
            >
              <span>{s.icon}</span>
              <span className="text-sm">{s.label}</span>
            </motion.a>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
