export default function EmberParticles() {
    const particles = Array.from({ length: 20 });
  
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((_, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-orange-400/40 blur-[1px] animate-floatEmber"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 8 + 6}s`,
            }}
          />
        ))}
      </div>
    );
  }