
import React from 'react';
import { AthleteRank } from '../types';
import { Ruler, Trophy, Flame } from 'lucide-react';
import { ATHLETE_RANK_CONFIG } from '../constants';

interface AthleteShareCardProps {
  rank: AthleteRank;
  km: number;
  phrase: string;
}

export const generateAthleteShareImage = (props: AthleteShareCardProps): Promise<string> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return resolve('');

    const config = ATHLETE_RANK_CONFIG[props.rank];
    const accentColor = '#22c55e'; // Green for cardio

    // 1. Dark Background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, 1080, 1920);

    // 2. Energetic Gradients
    const grad = ctx.createRadialGradient(540, 700, 100, 540, 700, 800);
    grad.addColorStop(0, 'rgba(34, 197, 94, 0.15)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    // 3. Grid Pattern
    ctx.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 1080; i += 60) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1920); ctx.stroke();
    }
    for (let i = 0; i < 1920; i += 60) {
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(1080, i); ctx.stroke();
    }

    // 4. Header Text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 60px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('INTENSIVÃO', 540, 200);
    ctx.fillStyle = '#dc2626';
    ctx.fillText('30', 740, 200);
    
    // 5. Stylized "3D" Character Silhouette (Simplified artistic representation)
    const centerX = 540;
    const centerY = 850;
    
    // Outer Glow for "Character"
    const charGlow = ctx.createRadialGradient(centerX, centerY, 50, centerX, centerY, 300);
    charGlow.addColorStop(0, 'rgba(34, 197, 94, 0.3)');
    charGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = charGlow;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 300, 0, Math.PI * 2);
    ctx.fill();

    // The Character (Geometric abstract athlete)
    ctx.fillStyle = '#ffffff';
    // Head
    ctx.beginPath(); ctx.arc(centerX, centerY - 240, 60, 0, Math.PI * 2); ctx.fill();
    // Torso
    ctx.beginPath();
    ctx.moveTo(centerX - 80, centerY - 160);
    ctx.lineTo(centerX + 80, centerY - 160);
    ctx.lineTo(centerX + 120, centerY + 80);
    ctx.lineTo(centerX - 120, centerY + 80);
    ctx.closePath(); ctx.fill();
    // Arm (Victory pose)
    ctx.beginPath();
    ctx.moveTo(centerX + 80, centerY - 120);
    ctx.lineTo(centerX + 200, centerY - 350);
    ctx.lineTo(centerX + 240, centerY - 320);
    ctx.lineTo(centerX + 120, centerY - 80);
    ctx.closePath(); ctx.fill();

    // 6. Rank Info
    ctx.fillStyle = accentColor;
    ctx.font = 'black 120px Inter, sans-serif';
    ctx.fillText(`${props.km} KM`, centerX, 1300);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 90px Inter, sans-serif';
    ctx.fillText(config.name.toUpperCase(), centerX, 1420);

    // 7. Divider
    ctx.fillStyle = accentColor;
    ctx.fillRect(centerX - 150, 1460, 300, 8);

    // 8. Phrase
    ctx.fillStyle = '#888888';
    ctx.font = 'italic 700 40px Inter, sans-serif';
    const words = props.phrase.split(' ');
    let line = '';
    let y = 1580;
    for (let n = 0; n < words.length; n++) {
      let testLine = line + words[n] + ' ';
      let metrics = ctx.measureText(testLine);
      if (metrics.width > 800 && n > 0) {
        ctx.fillText(line, centerX, y);
        line = words[n] + ' ';
        y += 60;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, centerX, y);

    // 9. Footer
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.font = 'black 30px Inter, sans-serif';
    ctx.fillText('MAIS UMA META DESBLOQUEADA', centerX, 1820);

    resolve(canvas.toDataURL('image/png'));
  });
};

const AthleteShareCard: React.FC<AthleteShareCardProps> = ({ rank, km, phrase }) => {
  const config = ATHLETE_RANK_CONFIG[rank];

  return (
    <div className="w-full aspect-[9/16] bg-black p-8 flex flex-col items-center justify-between border-2 border-green-600/20 relative overflow-hidden shadow-2xl rounded-3xl">
      {/* Background Energy Lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.2),transparent_70%)]" />
      </div>

      <div className="relative z-10 text-center">
        <h1 className="text-xl font-black tracking-tighter uppercase italic text-white">
          Intensivão <span className="text-red-600">30</span>
        </h1>
        <div className="h-0.5 w-12 bg-green-600 mx-auto mt-1" />
      </div>

      {/* Visual Character Representation */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative mb-6">
            <div className="absolute inset-0 bg-green-600/20 blur-[60px] rounded-full scale-150" />
            <div className="w-48 h-48 bg-neutral-900 rounded-full flex items-center justify-center border-4 border-white/5 shadow-2xl relative">
                <Flame size={100} className="text-green-500 animate-pulse" fill="currentColor" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-white text-black font-black px-4 py-2 rounded-xl text-2xl rotate-12 shadow-2xl">
                {km} KM
            </div>
        </div>
        
        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] mb-4 text-green-500">META DESBLOQUEADA</h2>
        <h3 className="text-4xl font-black italic uppercase tracking-tighter text-white leading-none">
          {config.name}
        </h3>
      </div>

      <div className="relative z-10 text-center w-full">
        <p className="text-neutral-400 font-bold italic text-sm px-6 mb-8 leading-tight">
          "{phrase}"
        </p>
        
        <div className="border-t border-white/10 pt-6 px-4 flex flex-col items-center gap-1">
            <span className="text-[10px] font-black uppercase text-neutral-600 tracking-widest">Atleta Intensivo</span>
            <span className="text-lg font-black italic text-white uppercase tracking-tighter">#METAS_VENCIDAS</span>
        </div>
      </div>
    </div>
  );
};

export default AthleteShareCard;
