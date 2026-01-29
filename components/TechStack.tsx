
import React from 'react';

const TechStack: React.FC = () => {
  const stacks = [
    { cat: 'Languages', items: ['Rust', 'Golang', 'Python', 'TypeScript', 'C++'] },
    { cat: 'Cloud & Infrastructure', items: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'GCP'] },
    { cat: 'Backend & Data', items: ['PostgreSQL', 'Redis', 'Kafka', 'Elasticsearch', 'GraphQL'] },
    { cat: 'AI & ML', items: ['PyTorch', 'TensorFlow', 'OpenAI', 'LangChain', 'HuggingFace'] }
  ];

  return (
    <section id="stack" className="py-24 bg-slate-100 dark:bg-slate-900/30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-sky-500 font-bold tracking-widest uppercase text-sm mb-4">Deep Tech Stack</h2>
            <h3 className="text-4xl font-black text-slate-900 dark:text-white">Ferramentas de precisão para desafios complexos.</h3>
          </div>
          <div className="text-slate-500 text-sm font-mono bg-white dark:bg-slate-900 px-3 py-1 rounded-md border border-slate-200 dark:border-slate-800">
            &lt; elite_engineers_only /&gt;
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {stacks.map((group, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-950/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800/50 shadow-sm dark:shadow-none transition-all">
              <h4 className="text-sky-500 font-mono text-sm mb-6 flex items-center gap-2 font-bold uppercase tracking-wider">
                <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse"></span>
                {group.cat}
              </h4>
              <div className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span key={item} className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300 text-sm font-medium hover:border-sky-500 dark:hover:border-sky-500/30 hover:text-sky-600 dark:hover:text-white transition-all cursor-default shadow-sm dark:shadow-none">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
