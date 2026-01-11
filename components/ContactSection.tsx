
import React from 'react';
import { ArrowRight } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="bg-nexus-dark/30 border border-white/10 rounded-2xl p-8 md:p-16 flex flex-col lg:flex-row gap-16 overflow-hidden relative">
        {/* Subtle mesh background for form */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="grid grid-cols-10 h-full">
            {[...Array(100)].map((_, i) => (
              <div key={i} className="border-[0.5px] border-nexus-cyan/20"></div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2 z-10">
          <h2 className="font-orbitron text-5xl font-black mb-8 leading-tight">
            Ready to <br /> <span className="text-nexus-cyan">Scale?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-sm font-light leading-relaxed">
            Estrategia visual para marcas audaces que no juegan a empatar. Convertimos visión en dominio de mercado.
          </p>
        </div>

        <div className="lg:w-1/2 z-10">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <input 
                  type="text" 
                  placeholder="Nombre" 
                  className="w-full bg-nexus-black/50 border border-white/10 p-4 text-sm focus:border-nexus-cyan focus:outline-none transition-colors rounded-sm"
                />
              </div>
              <div className="space-y-2">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full bg-nexus-black/50 border border-white/10 p-4 text-sm focus:border-nexus-cyan focus:outline-none transition-colors rounded-sm"
                />
              </div>
            </div>
            <div className="space-y-2">
              <textarea 
                placeholder="Mensaje" 
                rows={5}
                className="w-full bg-nexus-black/50 border border-white/10 p-4 text-sm focus:border-nexus-cyan focus:outline-none transition-colors rounded-sm resize-none"
              ></textarea>
            </div>
            <button className="w-full py-4 bg-nexus-dark border border-nexus-cyan text-nexus-cyan font-orbitron text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-nexus-cyan hover:text-nexus-black transition-all shadow-neon-cyan">
              INICIAR COMUNICACIÓN <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
