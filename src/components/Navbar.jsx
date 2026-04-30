import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 🔥 Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-50 bg-transparent">
        <div
        className="h-full relative overflow-hidden transition-all duration-200"
        style={{ width: `${scrollProgress}%` }}
        >
        {/* Base glow */}
        <div className="h-full bg-gradient-to-r from-orange-500 via-red-500 to-yellow-400 shadow-[0_0_20px_rgba(255,100,0,0.9)]" />

        {/* Shimmer layer */}
        <div className="absolute inset-0 animate-[shimmer_2s_linear_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-30" />
    </div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-black/40 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-lg font-semibold tracking-wide">
            Hardik
          </h1>

          <div className="hidden md:flex gap-6 text-sm text-gray-300">
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#github" className="hover:text-white transition">GitHub</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>

        </div>
      </nav>
    </>
  );
}