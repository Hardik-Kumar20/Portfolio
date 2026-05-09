import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import Reveal from "../components/Reveal";
export default function Contact() {
  const socials = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      link: "https://github.com/Hardik-Kumar20",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/hardik-kumar-015111288/",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      link: "#",
    },
  ];


  return (
    <Reveal>
    <section id="contact" className="py-24 px-6 text-center relative">

      {/* 🔥 Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,80,0,0.15),transparent_70%)]" />

      <h2 className="text-3xl md:text-4xl font-bold mb-6 relative">
        Get in Touch
      </h2>

      <p className="text-gray-400 mb-12 relative">
        Let’s build something awesome or just connect.
      </p>

      {/* 🔥 Social Icons */}
      <div className="flex justify-center gap-8 relative">

        {socials.map((item, i) => (
          <a
            key={i}
            href={item.link}
            target="_blank"
            className="group relative w-16 h-16 flex items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-lg transition duration-300 hover:scale-110"
          >
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition duration-300 bg-[conic-gradient(from_0deg,transparent,rgba(255,120,0,0.8),transparent)] animate-spin-slow" />

            {/* Inner icon */}
            <span className="text-xl text-gray-300 group-hover:text-white z-10 transition">
              {item.icon}
            </span>

            {/* Pulse effect */}
            <div className="pulse-ring absolute inset-0 z-0 rounded-full bg-orange-500/20 pointer-events-none" />
          </a>
        ))}

      </div>

      {/* 🔥 Email Button */}
      <div className="mt-12 relative">
        <a
          href="mailto:your-email@example.com"
          className="px-8 py-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium hover:scale-105 hover:shadow-[0_0_20px_rgba(255,100,0,0.8)] transition"
        >
          Email Me
        </a>
      </div>

    </section>
    </Reveal>
  );
}