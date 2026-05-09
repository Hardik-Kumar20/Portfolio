import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import EmberParticles from "../components/EmberParticles";

export default function Hero() {
  return (
    <Reveal>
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
      <EmberParticles/>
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
          src="/SkullProfile.png"
          alt="Hardik"
          animate={{ y: [2, -8, 8] }}
          transition={{
            duration: 3,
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

        {/* 🔥 Premium Fire Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-10 flex justify-center gap-5 flex-wrap"
      >
        {/* Primary Button */}
        <motion.a
          href="#projects"
          whileHover={{
            y: -4,
            scale: 1.03,
          }}
          whileTap={{ scale: 0.98 }}
          className="relative px-8 py-4 rounded-full font-semibold text-white
          bg-gradient-to-r from-orange-500 via-red-500 to-orange-600
          shadow-[0_0_20px_rgba(255,100,0,0.35)]
          hover:shadow-[0_0_35px_rgba(255,100,0,0.7)]
          transition duration-300 overflow-hidden"
        >
          <span className="relative z-10">
            View Projects
          </span>

          {/* Lava Glow Layer */}
          <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-500 bg-white/10 blur-xl" />
        </motion.a>

        {/* Secondary Button */}
        <motion.a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{
            y: -4,
            scale: 1.03,
          }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-4 rounded-full font-semibold
          border border-orange-400/50 text-orange-300
          backdrop-blur-md bg-white/5
          hover:bg-orange-500 hover:text-white
          hover:shadow-[0_0_30px_rgba(255,100,0,0.45)]
          transition duration-300"
        >
          GitHub
        </motion.a>
      </motion.div>

      </div>
    </section>
    </Reveal>
  );
}