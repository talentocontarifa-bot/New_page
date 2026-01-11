
import React from 'react';

const ExecutionProtocol: React.FC = () => {
  const steps = [
    { id: '01', title: 'Inmersión', desc: 'Inmersión e investigación profunda para instalar el núcleo.', progress: 45 },
    { id: '02', title: 'Estrategia', desc: 'Estrategia visual determinante interconectada.', progress: 78 },
    { id: '03', title: 'Construcción', desc: 'Conceptualización de piezas y arquitectura de marca.', progress: 62 },
    { id: '04', title: 'Despliegue', desc: 'Despliegue ambicioso en las áreas proyectadas y monitoreo.', progress: 30 }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="font-orbitron text-4xl font-black mb-6 leading-tight">
          Protocolo de <br /> Ejecución
        </h2>
        <p className="text-gray-400 text-lg mb-8 max-w-md font-light">
          Estrategia visual para marcas audaces que no juegan a empatar. Convertimos visión en dominio de mercado.
        </p>
      </div>

      <div className="space-y-10">
        {steps.map((step) => (
          <div key={step.id} className="group cursor-default">
            <div className="flex items-center gap-6 mb-3">
              <span className="font-orbitron text-3xl font-bold text-white/20 group-hover:text-nexus-purple transition-colors">{step.id}</span>
              <div className="w-2 h-2 rounded-full bg-nexus-purple shadow-neon-purple"></div>
              <h3 className="font-orbitron text-xl font-bold tracking-wide">{step.title}</h3>
            </div>
            <div className="pl-16">
              <p className="text-gray-500 text-sm mb-4 leading-relaxed group-hover:text-gray-300 transition-colors">
                {step.desc}
              </p>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-nexus-purple to-nexus-cyan shadow-neon-purple transition-all duration-1000 ease-out"
                  style={{ width: `${step.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExecutionProtocol;
