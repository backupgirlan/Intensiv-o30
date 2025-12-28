
import React, { useState } from 'react';
import { PlayCircle, Headphones, Quote, Star, PauseCircle, SkipForward, Flame, Target, ShieldCheck } from 'lucide-react';

const MindsetView: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="p-6 space-y-8 pb-24 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black italic uppercase tracking-tighter">MENTE <span className="text-red-600">BLINDADA</span></h2>
        <p className="text-neutral-500 text-sm mt-1">A disciplina é o que sobra quando a motivação morre.</p>
      </header>

      <section className="bg-red-600 rounded-[2.5rem] p-8 relative overflow-hidden group cursor-pointer shadow-2xl shadow-red-900/30">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Headphones size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/80">Áudio do Dia • 08:45</span>
          </div>
          <h3 className="text-3xl font-black italic leading-[0.9] uppercase mb-8">A ANATOMIA DA <br/>VERDADEIRA <br/>DISCIPLINA</h3>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-white text-black h-16 w-16 rounded-full flex items-center justify-center shadow-xl active:scale-90 transition-all"
            >
              {isPlaying ? <PauseCircle size={32} fill="currentColor" /> : <PlayCircle size={32} fill="currentColor" />}
            </button>
            <div className="flex-1">
              <div className="h-1.5 bg-black/20 rounded-full w-full mb-2">
                <div className={`h-full bg-white rounded-full transition-all duration-300 ${isPlaying ? 'w-1/3' : 'w-0'}`} />
              </div>
              <div className="flex justify-between text-[10px] font-black text-white/60">
                <span>02:15</span>
                <span>-06:30</span>
              </div>
            </div>
          </div>
        </div>
        <Flame className="absolute -bottom-6 -right-6 w-40 h-40 text-red-700/40 rotate-12" />
      </section>

      <div className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <h3 className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em]">Cargas Mentais</h3>
          <Target size={14} className="text-neutral-600" />
        </div>
        
        <MindsetItem 
          title="O Custo da Medocridade" 
          description="Por que você aceita ser comum quando pode ser extraordinário? O fracasso dói, mas o arrependimento mata." 
          icon={<ShieldCheck size={20} className="text-red-600" />}
        />
        <MindsetItem 
          title="Dopamina vs Esforço" 
          description="Pare de buscar prazer rápido em telas e comida. Comece a buscar o orgulho duradouro do suor e da fome controlada." 
          icon={<Flame size={20} className="text-red-600" />}
        />
        <MindsetItem 
          title="O Silêncio dos Fracos" 
          description="Enquanto eles dormem e reclamam, você constrói o seu império físico e mental em silêncio. Resultado fala mais alto." 
          icon={<Star size={20} className="text-red-600" />}
        />
      </div>

      <section className="py-12 text-center border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-red-600/5 blur-3xl rounded-full scale-150 pointer-events-none" />
        <Quote className="text-red-600 mx-auto mb-6 opacity-40" size={40} />
        <p className="text-2xl font-black italic px-4 leading-tight uppercase tracking-tighter relative z-10">
          "A autodisciplina é a forma mais pura de <span className="text-red-600">AMOR PRÓPRIO</span>."
        </p>
      </section>
    </div>
  );
};

const MindsetItem = ({ title, description, icon }: { title: string, description: string, icon: React.ReactNode }) => (
  <div className="bg-neutral-900 p-6 rounded-[2rem] border border-white/5 hover:border-red-600 transition-all cursor-pointer group active:scale-95">
    <div className="flex items-start gap-4">
      <div className="mt-1">{icon}</div>
      <div>
        <h4 className="text-xl font-black italic uppercase group-hover:text-red-500 transition-colors tracking-tight">{title}</h4>
        <p className="text-neutral-500 text-sm mt-2 leading-snug font-medium italic">{description}</p>
      </div>
    </div>
  </div>
);

export default MindsetView;
