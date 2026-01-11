
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Portfolio: React.FC = () => {
  const projects = [
    {
      title: "Nexus Protocol",
      category: "Fotografía en hover",
      img: "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Aura Skin",
      category: "Fotografía en hover",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Cortex Analytics",
      category: "Toma el control en hover",
      img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-16">
        <h2 className="font-orbitron text-4xl font-bold tracking-tight">Portfolio</h2>
        <div className="flex gap-4">
          <button className="p-2 border border-white/10 rounded hover:bg-white/5">
            <ChevronLeft size={16} />
          </button>
          <button className="p-2 border border-white/10 rounded hover:bg-white/5">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((proj, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-6 bg-nexus-dark">
              <img 
                src={proj.img} 
                alt={proj.title} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-nexus-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {/* Decorative line corners */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-nexus-cyan opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-nexus-cyan opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            </div>
            <h3 className="font-orbitron text-xl font-bold mb-1 group-hover:text-nexus-cyan transition-colors">{proj.title}</h3>
            <p className="text-gray-500 text-sm uppercase tracking-widest">{proj.category}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
