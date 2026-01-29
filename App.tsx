
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import TechStack from './components/TechStack';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={`relative min-h-screen selection:bg-sky-500/30 transition-colors duration-300 ${isDarkMode ? 'dark bg-[#020617]' : 'bg-slate-50'}`}>
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        
        {/* About Section */}
        <section id="about" className="py-24 bg-white dark:bg-[#020617]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-sky-500/20 rounded-3xl blur-2xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" 
                  alt="Yennda Tech Engineers" 
                  className="relative rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute -bottom-6 -right-6 p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hidden md:block">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-black text-sky-500">100%</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">Code Quality<br/>Coverage</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 className="text-sky-500 font-bold tracking-widest uppercase text-sm mb-4">Manifesto</h2>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white mb-8 leading-tight">
                  Não apenas entregamos código, <br />
                  <span className="text-sky-500">construímos vantagens competitivas.</span>
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">
                  Como braço tecnológico do <strong>Yennda Group</strong>, nascemos para resolver os problemas mais complexos de engenharia. Nossos times são compostos apenas pelo top 1% de desenvolvedores, focados em criar sistemas que não falham sob pressão.
                </p>
                <div className="space-y-4">
                  {[
                    'Arquitetura focada em escalabilidade infinita',
                    'Segurança de nível bancário em cada commit',
                    'Uso agressivo de IA para automação de core business',
                    'Performance medida em microssegundos'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                      <svg className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <TechStack />
        
        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-slate-100 dark:bg-transparent">
          <div className="absolute inset-0 bg-sky-500/5"></div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8">
              Pronto para elevar seu patamar tecnológico?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-xl mb-12">
              Estamos prontos para projetar, desenvolver e escalar sua visão.
            </p>
            <button className="px-10 py-5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xl rounded-2xl shadow-2xl shadow-sky-500/20 transition-all transform hover:scale-105 active:scale-95">
              Solicitar Proposta de Core System
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
