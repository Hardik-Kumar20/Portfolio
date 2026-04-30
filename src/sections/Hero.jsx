import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">

      {/* 🔥 Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,80,0,0.15),transparent_60%)]" />

      {/* 🔥 Animated blur orbs */}
      <div className="absolute w-72 h-72 bg-orange-500/20 rounded-full blur-3xl top-20 left-10 animate-pulse" />
      <div className="absolute w-72 h-72 bg-red-500/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse" />

      <div className="relative text-center max-w-3xl">

        {/* 🔥 Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-orange-400 via-red-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,100,0,0.8)]">
            Hardik
          </span>
        </motion.h1>

        {/* 🔥 Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg text-gray-300"
        >
          I build scalable web apps & intelligent systems using React, Node.js and AI.
        </motion.p>

        {/* 🔥 Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-medium hover:scale-105 hover:shadow-[0_0_20px_rgba(255,100,0,0.8)] transition"
          >
            View Projects
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            className="px-6 py-3 border border-orange-400 text-orange-300 rounded-full hover:bg-orange-500 hover:text-white hover:shadow-[0_0_15px_rgba(255,100,0,0.8)] transition"
          >
            GitHub
          </a>
        </motion.div>

      </div>
    </section>
  );
}