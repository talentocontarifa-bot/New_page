
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-nexus-black/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-nexus-cyan to-nexus-purple flex items-center justify-center animate-pulse">
            <div className="w-5 h-5 bg-nexus-black rounded-full"></div>
          </div>
          <span className="font-orbitron font-bold text-xl tracking-tighter">NEXUS</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium">
          <a href="#" className="text-nexus-cyan transition-colors">Home</a>
          <a href="#planos" className="hover:text-nexus-cyan transition-colors">Agencia</a>
          <a href="#portfolio" className="hover:text-nexus-cyan transition-colors">Portfolio</a>
          <a href="#blog" className="hover:text-nexus-cyan transition-colors">Blog</a>
          <a href="#contact" className="hover:text-nexus-cyan transition-colors">Contact</a>
        </div>

        <button className="hidden md:block px-6 py-2 border border-nexus-cyan text-nexus-cyan text-xs font-bold uppercase tracking-widest hover:bg-nexus-cyan hover:text-nexus-black transition-all rounded-sm shadow-neon-cyan">
          VER TRABAJOS
        </button>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <div className="space-y-1.5">
            <div className={`w-6 h-0.5 bg-white transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-white transition-all ${isOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-nexus-dark border-b border-white/10 px-6 py-8 flex flex-col gap-6 font-orbitron uppercase text-sm">
          <a href="#" className="text-nexus-cyan">Home</a>
          <a href="#planos">Agencia</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
