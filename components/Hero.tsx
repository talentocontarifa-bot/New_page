
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <h1 className="font-orbitron text-5xl md:text-7xl font-black leading-tight mb-6">
            Diseño que <br />
            <span className="text-nexus-cyan glow-text">Construye <br /> Imperios</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-lg mb-10 leading-relaxed font-light">
            Estrategia visual para marcas audaces que no juegan a empatar. Convertimos visión en dominio de mercado con estética de vanguardia.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-nexus-cyan text-nexus-black font-bold uppercase tracking-wider hover:bg-white transition-all rounded-sm shadow-neon-cyan">
              INICIAR DIAGNÓSTICO
            </button>
            <button className="px-8 py-4 border border-white/20 hover:border-nexus-cyan hover:text-nexus-cyan font-bold uppercase tracking-wider transition-all rounded-sm">
              VER TRABAJOS
            </button>
          </div>
        </div>

        <div className="relative flex justify-center items-center h-[500px]">
          {/* Main Visual: Futuristic Neural Network/Brain representation */}
          <div className="relative w-full h-full max-w-[500px] animate-pulse">
            <img 
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800" 
              alt="Neural Visualization" 
              className="absolute inset-0 w-full h-full object-contain opacity-80 mix-blend-screen grayscale"
            />
            {/* SVG Overlays for data points */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="120" fill="none" stroke="#00f2ff" strokeWidth="0.5" strokeDasharray="5 5" className="animate-[spin_20s_linear_infinite]" />
              <circle cx="200" cy="200" r="160" fill="none" stroke="#bc13fe" strokeWidth="0.5" strokeDasharray="10 10" className="animate-[spin_30s_linear_infinite_reverse]" />
              
              <g className="animate-bounce" style={{ animationDuration: '3s' }}>
                <circle cx="100" cy="150" r="4" fill="#00f2ff" />
                <text x="110" y="155" fill="#00f2ff" fontSize="10" fontFamily="Orbitron">01 DATA</text>
              </g>
              <g className="animate-bounce" style={{ animationDuration: '4s' }}>
                <circle cx="300" cy="120" r="4" fill="#bc13fe" />
                <text x="310" y="125" fill="#bc13fe" fontSize="10" fontFamily="Orbitron">02 CORE</text>
              </g>
            </svg>
          </div>
          
          {/* Ambient Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-nexus-cyan/20 blur-[100px] rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-1/3 w-64 h-64 bg-nexus-purple/20 blur-[80px] rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
