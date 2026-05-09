import Reveal from "../components/Reveal";
export default function Skills() {
    const skills = {
      Frontend: ["React", "JavaScript", "Tailwind"],
      Backend: ["Node.js", "Express"],
      Database: ["MongoDB"],
      Tools: ["Git", "Postman"],
    };
  
    return (
      <Reveal>
      <section id="skills" className="py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Skills
        </h2>
  
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items]) => (
  
        <div key={category} className="group relative rounded-xl p-[1px]">

        {/* 🔥 Border layer (controlled, not rotating block) */}
        <div className="absolute inset-0 rounded-xl overflow-hidden opacity-20 group-hover:opacity-80 transition duration-300">
            <div className="w-full h-full bg-[linear-gradient(120deg,transparent,rgba(255,120,0,0.8),transparent)] animate-borderMove group-hover:animate-borderMoveFast" />
        </div>

        {/* 🧱 Card */}
        <div className="relative bg-black rounded-xl p-6 border border-white/10">
            <h3 className="text-xl font-semibold mb-4">{category}</h3>

            <div className="flex flex-wrap gap-2">
            {items.map((skill, i) => (
                <span
                key={i}
                className="px-3 py-1 text-sm bg-white/10 rounded-full"
                >
                {skill}
                </span>
            ))}
            </div>
        </div>

        </div>
  
          ))}
        </div>
      </section>
      </Reveal>
    );
  }