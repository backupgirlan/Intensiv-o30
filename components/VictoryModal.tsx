
import React, { useEffect, useState } from 'react';
import { Trophy, ChevronRight, Zap, Award, Crown, Check, Share2, X, Instagram, MessageCircle, Download } from 'lucide-react';
import { UserClass } from '../types';
import ShareCard, { generateShareImage } from './ShareCard';

interface VictoryModalProps {
  type: 'daily' | 'evolution';
  newClass?: UserClass;
  streak: number;
  onClose: () => void;
}

const VictoryModal: React.FC<VictoryModalProps> = ({ type, newClass, streak, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSharePreview, setShowSharePreview] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    if ('vibrate' in navigator) {
      navigator.vibrate([100, 50, 100]);
    }
  }, []);

  const phrases = [
    "Mais um dia. Mais disciplina. Você está vencendo.",
    "Enquanto muitos desistem, você avança.",
    "Resultado é consequência de constância.",
    "Um dia a mais longe da sua versão fraca."
  ];

  const classData = {
    [UserClass.D]: { name: 'Recruta', color: 'text-neutral-500', bg: 'bg-neutral-800', glow: '', icon: <Award size={48} />, phrase: 'O primeiro passo foi dado.' },
    [UserClass.C]: { name: 'Constante', color: 'text-green-500', bg: 'bg-green-600', glow: 'glow-green', icon: <Check size={48} />, phrase: 'Uma semana sem falhar. Poucos chegam até aqui.' },
    [UserClass.B]: { name: 'Imparável', color: 'text-blue-500', bg: 'bg-blue-600', glow: 'glow-blue', icon: <Zap size={48} />, phrase: 'Duas semanas. Seu corpo mudou. Sua mente também.' },
    [UserClass.A]: { name: 'Elite', color: 'text-yellow-500', bg: 'bg-yellow-500', glow: 'glow-gold', icon: <Crown size={48} />, phrase: '30 dias sem falhas. Você venceu a si mesmo.' }
  };

  const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
  const currentClass = newClass || UserClass.D;

  const handleDownload = async () => {
    setIsGenerating(true);
    const dataUrl = await generateShareImage({
        type,
        uClass: currentClass,
        streak,
        phrase: type === 'daily' ? randomPhrase : (newClass ? classData[newClass].phrase : '')
    });
    const link = document.createElement('a');
    link.download = `conquista-dia-${streak}.png`;
    link.href = dataUrl;
    link.click();
    setIsGenerating(false);
  };

  const handleInstagramShare = async () => {
    // Web doesn't support direct Instagram stories posting, we provide download and instructions
    alert("Para postar no Instagram: Vamos baixar sua imagem 1080x1920. Abra o app do Instagram e selecione-a na galeria!");
    handleDownload();
  };

  const handleWhatsAppShare = async () => {
    const text = encodeURIComponent(`30 dias. Zero falhas. Classe ${currentClass} no Intensivão 30 Dias! #Intensivao30Dias`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/95 backdrop-blur-xl transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div 
            key={i} 
            className={`absolute w-2 h-2 rounded-sm animate-bounce ${i % 3 === 0 ? 'bg-red-600' : i % 3 === 1 ? 'bg-yellow-500' : 'bg-blue-500'}`}
            style={{ 
              left: `${Math.random() * 100}%`, 
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${1 + Math.random() * 2}s`,
              opacity: 0.6
            }}
          />
        ))}
      </div>

      <div className={`w-full max-w-sm bg-neutral-900 border border-white/10 rounded-[3rem] p-10 text-center shadow-2xl transform transition-all duration-700 ${isVisible ? 'scale-100 translate-y-0' : 'scale-50 translate-y-40'}`}>
        {type === 'daily' ? (
          <>
            <div className="relative inline-block mb-8 group">
              <div className="absolute inset-0 bg-yellow-500/40 blur-3xl rounded-full scale-150 animate-pulse" />
              <div className="bg-yellow-500 p-8 clip-hex glow-gold shadow-2xl transform transition-transform duration-500 animate-bounce">
                <Trophy size={64} className="text-black drop-shadow-[4px_4px_0px_rgba(0,0,0,0.2)]" />
              </div>
            </div>
            <h2 className="text-4xl font-black italic uppercase mb-2 tracking-tighter">DIA PERFEITO!</h2>
            <div className="flex items-center justify-center gap-2 mb-8 bg-white/5 py-2 rounded-full border border-white/5">
              <Zap size={20} className="text-yellow-500 fill-yellow-500" />
              <span className="text-xl font-black text-white">{streak} DIAS SEGUIDOS</span>
            </div>
            <p className="text-neutral-400 font-bold italic text-lg leading-tight mb-10 px-4">"{randomPhrase}"</p>
          </>
        ) : (
          <>
            <div className="relative inline-block mb-8">
              <div className={`absolute inset-0 ${newClass ? classData[newClass].color.replace('text', 'bg') : 'bg-red-500'}/30 blur-3xl rounded-full scale-150 animate-pulse`} />
              <div className={`w-32 h-32 flex items-center justify-center clip-hex ${newClass ? classData[newClass].bg : 'bg-neutral-800'} ${newClass ? classData[newClass].glow : ''} animate-shimmer relative overflow-hidden`}>
                <div className="text-white relative z-10 drop-shadow-lg">
                  {newClass ? classData[newClass].icon : <Award size={48} />}
                </div>
              </div>
            </div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] mb-4 text-neutral-500">PROMOÇÃO DE CLASSE</h2>
            <h3 className={`text-5xl font-black italic uppercase mb-6 tracking-tighter ${newClass ? classData[newClass].color : ''}`}>
              CLASSE {newClass}
            </h3>
            <p className="text-2xl font-black italic mb-10 leading-tight text-white">
              {newClass ? classData[newClass].phrase : ''}
            </p>
          </>
        )}

        <div className="space-y-4">
          <button 
            onClick={onClose}
            className="w-full bg-white text-black py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-2 active:scale-95 transition-all shadow-[0_10px_30px_rgba(255,255,255,0.1)] hover:bg-neutral-100"
          >
            CONTINUAR <ChevronRight size={24} />
          </button>
          
          <button 
            onClick={() => setShowSharePreview(true)}
            className="w-full bg-red-600/10 text-red-600 border border-red-600/20 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <Share2 size={20} /> COMPARTILHAR
          </button>
        </div>
      </div>

      {showSharePreview && (
        <div className="fixed inset-0 z-[210] flex flex-col items-center justify-center p-4 bg-black/98 animate-in fade-in zoom-in duration-300">
          <button 
            onClick={() => setShowSharePreview(false)}
            className="absolute top-8 right-8 text-neutral-500 hover:text-white transition-colors p-2"
          >
            <X size={32} />
          </button>
          
          <div className="w-full max-w-sm flex flex-col h-full justify-center">
            <ShareCard 
              type={type} 
              uClass={currentClass} 
              streak={streak} 
              phrase={type === 'daily' ? randomPhrase : (newClass ? classData[newClass].phrase : '')} 
            />
            
            <div className="mt-8 grid grid-cols-2 gap-3">
              <button 
                onClick={handleInstagramShare}
                className="bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 text-white py-4 rounded-2xl font-black flex flex-col items-center justify-center gap-1 shadow-xl active:scale-95 transition-all"
              >
                <Instagram size={24} />
                <span className="text-[10px] uppercase">Instagram</span>
              </button>

              <button 
                onClick={handleWhatsAppShare}
                className="bg-green-600 text-white py-4 rounded-2xl font-black flex flex-col items-center justify-center gap-1 shadow-xl active:scale-95 transition-all"
              >
                <MessageCircle size={24} />
                <span className="text-[10px] uppercase">WhatsApp</span>
              </button>

              <button 
                onClick={handleDownload}
                disabled={isGenerating}
                className="col-span-2 bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all disabled:opacity-50"
              >
                {isGenerating ? 'GERANDO...' : <><Download size={20} /> SALVAR IMAGEM (1080x1920)</>}
              </button>
            </div>
            <p className="text-neutral-500 text-center text-[10px] font-black uppercase tracking-widest italic mt-4">
              Resolução de Stories (1080x1920)
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VictoryModal;
