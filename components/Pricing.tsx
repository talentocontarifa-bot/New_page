
import React from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: "Plan Génesis",
      features: [
        "Core de redacción emocional",
        "Features detallados",
        "Liderazgo metodológico"
      ]
    },
    {
      name: "Plan Impulso",
      features: [
        "Gestión evolutiva",
        "Estrategia de marca",
        "Métricas avanzadas",
        "Trabajo visual y manejo"
      ],
      highlight: true
    },
    {
      name: "Plan Dominio",
      features: [
        "Conceptualización unificada",
        "Features destacados",
        "Liderazgo preferencial",
        "Métricas evolutivas",
        "Trabajo visual y manejo"
      ]
    }
  ];

  return (
    <section id="planos" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-16">
        <h2 className="font-orbitron text-4xl font-bold tracking-tight">Planos</h2>
        <div className="flex gap-4">
          <button className="p-3 border border-white/10 rounded-full hover:bg-white/5 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <button className="p-3 border border-nexus-cyan rounded-full text-nexus-cyan hover:bg-nexus-cyan/10 transition-colors shadow-neon-cyan">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <div 
            key={i} 
            className={`relative p-10 rounded-xl bg-nexus-dark/50 backdrop-blur-sm border transition-all duration-500 group overflow-hidden ${
              plan.highlight ? 'border-nexus-cyan shadow-neon-cyan scale-105 z-10' : 'border-white/10 hover:border-white/30'
            }`}
          >
            {/* Inner background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-b from-nexus-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <h3 className="font-orbitron text-2xl font-bold mb-8">{plan.name}</h3>
            
            <ul className="space-y-4 mb-12">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-400">
                  <Check size={16} className="text-nexus-cyan mt-0.5 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-3 font-orbitron text-xs font-bold uppercase tracking-widest border transition-all rounded-sm ${
              plan.highlight 
                ? 'bg-nexus-cyan text-nexus-black border-nexus-cyan' 
                : 'border-nexus-cyan text-nexus-cyan hover:bg-nexus-cyan/10'
            }`}>
              SELECCIONAR
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12 gap-2">
        <div className="w-8 h-1 bg-nexus-cyan rounded-full"></div>
        <div className="w-2 h-1 bg-white/20 rounded-full"></div>
        <div className="w-2 h-1 bg-white/20 rounded-full"></div>
      </div>
    </section>
  );
};

export default Pricing;
