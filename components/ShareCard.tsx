
import React, { useRef, useEffect } from 'react';
import { UserClass } from '../types';
import { Zap, Crown, Award, Check, Download, Instagram, MessageCircle } from 'lucide-react';

interface ShareCardProps {
  type: 'daily' | 'evolution';
  uClass: UserClass;
  streak: number;
  phrase: string;
}

export const generateShareImage = (props: ShareCardProps): Promise<string> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return resolve('');

    const isElite = props.uClass === UserClass.A;
    const accentColor = isElite ? '#eab308' : '#dc2626';

    // 1. Background
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, 1080, 1920);

    // 2. Gradients
    const grad = ctx.createLinearGradient(0, 0, 0, 960);
    grad.addColorStop(0, isElite ? 'rgba(234, 179, 8, 0.15)' : 'rgba(220, 38, 38, 0.15)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    // 3. Logo
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 60px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('INTENSIVÃO', 540, 200);
    ctx.fillStyle = '#dc2626';
    ctx.fillText('30', 740, 200);
    
    ctx.fillStyle = accentColor;
    ctx.fillRect(480, 230, 120, 6);

    // 4. Hexagon Badge
    const centerX = 540;
    const centerY = 750;
    const size = 250;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        ctx.lineTo(centerX + size * Math.cos(i * Math.PI / 3 - Math.PI / 6), 
                   centerY + size * Math.sin(i * Math.PI / 3 - Math.PI / 6));
    }
    ctx.closePath();
    ctx.fillStyle = isElite ? '#eab308' : (props.uClass === UserClass.B ? '#2563eb' : (props.uClass === UserClass.C ? '#16a34a' : '#262626'));
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 10;
    ctx.stroke();

    // 5. Icon placeholder (simplified)
    ctx.fillStyle = '#ffffff';
    ctx.font = '120px Inter, sans-serif';
    ctx.fillText(isElite ? '👑' : '⚡', centerX, centerY + 40);

    // 6. Text Content
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 110px Inter, sans-serif';
    ctx.fillText(props.type === 'daily' ? 'MISSÃO' : 'NOVA', 540, 1150);
    ctx.fillStyle = accentColor;
    ctx.fillText(props.type === 'daily' ? 'CONCLUÍDA' : 'PATENTE', 540, 1260);

    // 7. Streak Badge
    const badgeW = 600;
    const badgeH = 120;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(540 - badgeW/2, 1350, badgeW, badgeH, 60);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 50px Inter, sans-serif';
    ctx.fillText(`${props.streak} DIAS SEGUIDOS`, 540, 1425);

    // 8. Phrase
    ctx.fillStyle = '#737373';
    ctx.font = 'italic 700 36px Inter, sans-serif';
    const words = props.phrase.split(' ');
    let line = '';
    let y = 1600;
    for (let n = 0; n < words.length; n++) {
      let testLine = line + words[n] + ' ';
      let metrics = ctx.measureText(testLine);
      if (metrics.width > 800 && n > 0) {
        ctx.fillText(line, 540, y);
        line = words[n] + ' ';
        y += 50;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, 540, y);

    // 9. Hashtag
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 40px Inter, sans-serif';
    ctx.fillText('#IMPLACÁVEL', 540, 1800);

    resolve(canvas.toDataURL('image/png'));
  });
};

const ShareCard: React.FC<ShareCardProps> = ({ type, uClass, streak, phrase }) => {
  const classData = {
    [UserClass.D]: { name: 'Recruta', color: 'text-neutral-500', bg: 'bg-neutral-800', icon: <Award size={64} /> },
    [UserClass.C]: { name: 'Constante', color: 'text-green-500', bg: 'bg-green-600', icon: <Check size={64} /> },
    [UserClass.B]: { name: 'Imparável', color: 'text-blue-500', bg: 'bg-blue-600', icon: <Zap size={64} /> },
    [UserClass.A]: { name: 'Elite', color: 'text-yellow-500', bg: 'bg-yellow-500', icon: <Crown size={64} /> }
  };

  const active = classData[uClass];
  const isElite = uClass === UserClass.A;

  return (
    <div id="share-card-preview" className={`w-full aspect-[4/5] bg-neutral-950 p-8 flex flex-col items-center justify-between border-4 relative overflow-hidden shadow-2xl rounded-3xl transition-colors duration-1000 ${isElite ? 'border-yellow-500/50' : 'border-white/10'}`}>
      <div className={`absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b ${isElite ? 'from-yellow-500/10' : 'from-red-600/10'} to-transparent pointer-events-none`} />
      <div className={`absolute -bottom-20 -right-20 w-64 h-64 ${isElite ? 'bg-yellow-500/10' : 'bg-red-600/5'} blur-[100px] rounded-full pointer-events-none`} />
      
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-xl font-black tracking-tighter uppercase italic text-white">
          Intensivão <span className="text-red-600">30</span>
        </h1>
        <div className={`h-0.5 w-12 ${isElite ? 'bg-yellow-500' : 'bg-red-600'} mt-1`} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className={`w-32 h-32 flex items-center justify-center clip-hex ${active.bg} shadow-2xl mb-6 transform rotate-3 animate-pulse border-2 border-white/20`}>
          <div className="text-white drop-shadow-lg">
            {active.icon}
          </div>
        </div>
        
        <h2 className="text-5xl font-black italic uppercase tracking-tighter leading-none mb-2 text-white">
          {type === 'daily' ? 'MISSÃO' : 'NOVA'} <br/>
          <span className={isElite ? 'text-yellow-500' : 'text-red-600'}>{type === 'daily' ? 'CONCLUÍDA' : 'PATENTE'}</span>
        </h2>
        
        <div className={`flex items-center gap-2 ${isElite ? 'bg-yellow-500/10 border-yellow-500/20' : 'bg-white/5 border-white/10'} px-6 py-2 rounded-full border mt-4`}>
          <Zap size={20} className={isElite ? 'text-yellow-500 fill-yellow-500' : 'text-red-600 fill-red-600'} />
          <span className="text-2xl font-black italic text-white tracking-tighter">{streak} DIAS SEGUIDOS</span>
        </div>
      </div>

      <div className="relative z-10 text-center w-full">
        <p className="text-neutral-400 font-bold italic text-sm px-4 mb-6 leading-tight">
          "{isElite ? "30 dias. Zero falhas. Elite da Disciplina." : phrase}"
        </p>
        <div className="flex justify-between items-center border-t border-white/10 pt-4 px-2">
          <div className="text-left">
            <span className="text-[10px] font-black uppercase text-neutral-600 tracking-widest block">Patente</span>
            <span className={`text-xl font-black italic uppercase ${active.color}`}>{isElite ? 'ELITE SUPREMA' : `CLASSE ${uClass}`}</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-black uppercase text-neutral-600 tracking-widest block">Status</span>
            <span className="text-xl font-black italic text-white">#IMPLACÁVEL</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareCard;
