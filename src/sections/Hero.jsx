import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">

      {/* 🔥 Main Lava Core Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,90,0,0.18),transparent_55%)]" />

      {/* 🔥 Top Left Molten Orb */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-orange-500/20 rounded-full blur-[120px] animate-pulse" />

      {/* 🔥 Bottom Right Lava Orb */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-500/20 rounded-full blur-[140px] animate-pulse" />

      {/* 🔥 Center Ember Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-400/10 rounded-full blur-[160px]" />

      {/* 🔥 Smoke Layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />

      {/* 🔥 Texture Layer */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
      <div className="relative text-center max-w-3xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative flex justify-center mb-10"
      >
        {/* Outer Fire Aura */}
        <div className="absolute w-56 h-56 rounded-full bg-orange-500/20 blur-3xl animate-pulse" />

        {/* Middle Glow Ring */}
        <div className="absolute w-44 h-44 rounded-full border border-orange-400/40 shadow-[0_0_40px_rgba(255,100,0,0.5)] animate-pulse" />

        {/* Profile Image */}
        <motion.img
          src="/profile.jpg"
          alt="Hardik"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-40 h-40 rounded-full object-cover border-2 border-orange-400 shadow-[0_0_30px_rgba(255,120,0,0.6)]"
        />
      </motion.div>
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