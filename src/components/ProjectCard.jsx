export default function ProjectCard({ project }) {
  return (
    <div className="group relative rounded-2xl p-[1px] overflow-hidden">

      {/* 🔥 Animated Border Layer */}
      <div className="absolute inset-0 rounded-2xl">
        <div className="w-full h-full animate-borderSlow group-hover:animate-borderFast opacity-20 group-hover:opacity-100 transition duration-300 bg-[conic-gradient(from_0deg,transparent,rgba(255,120,0,0.7),transparent)]" />
      </div>

      {/* 🔥 Card */}
      <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(255,100,0,0.4)] transition duration-300">

        {/* Optional placeholder image */}
        <div className="w-full h-48 flex items-center justify-center bg-black/40 text-gray-500 text-sm">
          {project.language || "Project"}
        </div>

        <div className="p-5">
          <h3 className="text-xl font-semibold">
            {project.name}
          </h3>

          <p className="text-gray-400 text-sm mt-2 min-h-[60px]">
            {project.description || "No description available"}
          </p>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="text-xs px-2 py-1 bg-white/10 rounded-full">
              {project.language || "Code"}
            </span>

            <span className="text-xs px-2 py-1 bg-white/10 rounded-full">
              ⭐ {project.stargazers_count}
            </span>
          </div>

          {/* Links */}
          <div className="flex gap-4 mt-5">
            <a
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline hover:text-gray-300"
            >
              GitHub
            </a>

            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline hover:text-gray-300"
              >
                Live
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}