import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className="group relative rounded-3xl p-[1px] overflow-hidden h-full"
    >
      {/* Lava Glow Border */}
      <div className="absolute inset-0 rounded-3xl opacity-30 group-hover:opacity-100 transition duration-500">
        <div className="w-full h-full rounded-3xl bg-[conic-gradient(from_180deg,transparent,rgba(255,120,0,0.9),rgba(255,60,0,0.8),transparent)] animate-borderSlow group-hover:animate-borderFast" />
      </div>

      {/* Card Body */}
      <div className="relative rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.35)] group-hover:shadow-[0_0_35px_rgba(255,100,0,0.35)] transition duration-500 h-full flex flex-col">

        {/* Project Image Section */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          />

          {/* Overlay Glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-2xl font-semibold tracking-tight">
            {project.name}
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed mt-3 min-h-[72px]">
            {project.description || "No description available"}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-5">
            <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10">
              {project.language || "Code"}
            </span>

            <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10">
              ⭐ {project.stargazers_count}
            </span>
          </div>

          {/* Links */}
          <div className="flex gap-4 mt-auto pt-6">
            <a
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-sm border border-orange-400/40 text-orange-300 hover:bg-orange-500 hover:text-white hover:shadow-[0_0_20px_rgba(255,100,0,0.6)] transition duration-300"
            >
              GitHub
            </a>

            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full text-sm border border-white/10 hover:border-orange-300 hover:text-orange-300 transition duration-300"
              >
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}