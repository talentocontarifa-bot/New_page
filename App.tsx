
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Check, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Youtube,
  Instagram
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import ExecutionProtocol from './components/ExecutionProtocol';
import Portfolio from './components/Portfolio';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-rajdhani bg-nexus-black selection:bg-nexus-cyan selection:text-nexus-black">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-nexus-blue blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-nexus-purple blur-[120px] rounded-full"></div>
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <Pricing />
        <ExecutionProtocol />
        <Portfolio />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
