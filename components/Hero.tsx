
import React from 'react';

const Hero: React.FC = () => {
  const partners = [
    { name: 'AWS', label: 'Cloud Infrastructure' },
    { name: 'NVIDIA', label: 'AI Hardware' },
    { name: 'RUST', label: 'Native Engine' },
    { name: 'DOCKER', label: 'Virtualization' },
    { name: 'GO', label: 'Fast Backend' },
    { name: 'BUN', label: 'Runtime Elite' },
    { name: 'NODEJS', label: 'Enterprise Stack' }
  ];

  // Double the partners to create a seamless loop
  const carouselItems = [...partners, ...partners];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 overflow-hidden bg-slate-50 dark:bg-transparent transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 dark:bg-sky-500/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-900/10 dark:bg-sky-900/5 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 dark:opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex-1 flex flex-col justify-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 dark:bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-bold mb-8 tracking-widest uppercase">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
          </span>
          <span>Deep Tech Software Factory</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-none tracking-tighter mb-8">
          FÁBRICA DE SOFTWARE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-600">DE ELITE.</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 font-medium">
          Desenvolvendo o core tecnológico de todas as operações do 
          <span className="text-slate-900 dark:text-white font-bold"> Yennda Group</span>. 
          Arquitetura robusta, performance extrema e engenharia de precisão.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button className="w-full sm:w-auto px-8 py-4 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40 transform hover:-translate-y-1">
            Iniciar Projeto
          </button>
          <a href="#stack" className="w-full sm:w-auto px-8 py-4 bg-slate-200 dark:bg-slate-900/50 hover:bg-slate-300 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold rounded-xl transition-all backdrop-blur-sm text-center">
            Ver Tech Stack
          </a>
        </div>
      </div>

      {/* Partners Automated Carousel */}
      <div className="relative w-full py-12 bg-white/50 dark:bg-slate-900/20 backdrop-blur-sm border-y border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 dark:from-[#020617] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 dark:from-[#020617] to-transparent z-10"></div>
        
        <div className="carousel-track">
          {carouselItems.map((partner, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center px-12 min-w-[200px] group transition-all duration-300">
              <span className="text-2xl md:text-3xl font-black text-slate-400 dark:text-slate-600 group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">
                {partner.name}
              </span>
              <span className="text-[9px] tracking-[0.2em] text-slate-400 dark:text-slate-700 uppercase mt-1 font-bold">
                {partner.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
