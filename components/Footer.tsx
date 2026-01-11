
import React from 'react';
import { Facebook, Twitter, Linkedin, Youtube, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-20 pb-10 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="flex gap-8">
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Youtube size={20} /></a>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-xs uppercase tracking-widest text-gray-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#" className="hover:text-white transition-colors">Links</a>
            <a href="#" className="hover:text-white transition-colors">Contacto</a>
            <span className="text-nexus-cyan lowercase">iniciacoma@gmail.com</span>
          </div>
        </div>
        
        <div className="text-center text-[10px] uppercase tracking-[0.2em] text-gray-700">
          © 2024 NEXUS CREATIVE AGENCY — DIGITAL ARCHITECTURE & STRATEGY
        </div>
      </div>
    </footer>
  );
};

export default Footer;
