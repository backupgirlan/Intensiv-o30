
import React, { useState, useEffect } from 'react';
import { Trophy, ChevronRight, Share2, Download, X, Instagram, MessageCircle, Ruler, Star } from 'lucide-react';
import { AthleteRank } from '../types';
import { ATHLETE_RANK_CONFIG } from '../constants';
import AthleteShareCard, { generateAthleteShareImage } from './AthleteShareCard';

interface RankAchievementModalProps {
  rank: AthleteRank;
  km: number;
  onClose: () => void;
}

const RankAchievementModal: React.FC<RankAchievementModalProps> = ({ rank, km, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSharePreview, setShowSharePreview] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const config = ATHLETE_RANK_CONFIG[rank];

  useEffect(() => {
    setIsVisible(true);
    if ('vibrate' in navigator) {
      navigator.vibrate([150, 50, 150]);
    }
  }, []);

  const handleDownload = async () => {
    setIsGenerating(true);
    const dataUrl = await generateAthleteShareImage({
      rank,
      km,
      phrase: config.phrase
    });
    const link = document.createElement('a');
    link.download = `atleta-${config.name.toLowerCase().replace(/ /g, '-')}.png`;
    link.href = dataUrl;
    link.click();
    setIsGenerating(false);
  };

  const handleInstagramShare = () => {
    alert("Para postar no Instagram Stories: Vamos baixar sua imagem 1080x1920. Abra o Instagram e selecione-a na galeria!");
    handleDownload();
  };

  return (
    <div className={`fixed inset-0 z-[500] flex items-center justify-center p-6 bg-black/98 backdrop-blur-3xl transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Background Energy Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="absolute h-px bg-green-500 animate-pulse"
            style={{ 
              width: '200%',
              left: '-50%',
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 20 - 10}deg)`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: Math.random()
            }}
          />
        ))}
      </div>

      <div className={`w-full max-w-sm flex flex-col items-center text-center transform transition-all duration-1000 ${isVisible ? 'scale-100 translate-y-0' : 'scale-50 translate-y-40'}`}>
        
        <div className="relative mb-8 group">
          <div className="absolute inset-0 bg-green-600/30 blur-[100px] rounded-full scale-150 animate-pulse" />
          <div className="relative z-10 w-40 h-40 bg-green-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.4)] border-4 border-white/20">
             <Trophy size={80} className="text-black drop-shadow-lg" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-white text-black font-black px-4 py-2 rounded-xl text-xl rotate-12 shadow-xl">
             {km} KM
          </div>
        </div>

        <h3 className="text-neutral-500 font-black uppercase tracking-[0.4em] mb-4">META DESBLOQUEADA</h3>
        <h2 className="text-5xl font-black italic uppercase mb-6 tracking-tighter text-white">
          {config.name}
        </h2>
        
        <p className="text-2xl font-black italic text-neutral-400 leading-tight mb-12 px-6">
          "{config.phrase}"
        </p>

        <div className="w-full space-y-4 px-4">
          <button 
            onClick={() => setShowSharePreview(true)}
            className="w-full bg-green-600 text-black py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-2 active:scale-95 transition-all shadow-[0_0_30px_rgba(34,197,94,0.3)]"
          >
            <Share2 size={24} /> COMPARTILHAR CONQUISTA
          </button>
          
          <button 
            onClick={onClose}
            className="w-full bg-white/5 text-neutral-400 py-4 rounded-2xl font-black text-sm uppercase tracking-widest active:scale-95 transition-all"
          >
            CONTINUAR AVANÇANDO
          </button>
        </div>
      </div>

      {showSharePreview && (
        <div className="fixed inset-0 z-[510] flex flex-col items-center justify-center p-4 bg-black/98 animate-in fade-in zoom-in duration-300">
          <button 
            onClick={() => setShowSharePreview(false)}
            className="absolute top-8 right-8 text-neutral-500 hover:text-white transition-colors p-2"
          >
            <X size={32} />
          </button>
          
          <div className="w-full max-w-sm flex flex-col h-full justify-center">
            <AthleteShareCard 
              rank={rank}
              km={km}
              phrase={config.phrase}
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
                onClick={() => {
                  const text = encodeURIComponent(`INTENSIVÃO 30 DIAS - Desbloqueei o rank ${config.name} com ${km}km acumulados! #AtletaIntensivo`);
                  window.open(`https://wa.me/?text=${text}`, '_blank');
                }}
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
                {isGenerating ? 'GERANDO...' : <><Download size={20} /> SALVAR IMAGEM</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RankAchievementModal;
