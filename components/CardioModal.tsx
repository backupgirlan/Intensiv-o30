
import React, { useState } from 'react';
import { X, Footprints, Wind, Zap, Timer, CheckCircle2, Flame, Ruler } from 'lucide-react';

interface CardioModalProps {
  onClose: () => void;
  onSave: (minutes: number, type: string, km: number) => void;
}

const CardioModal: React.FC<CardioModalProps> = ({ onClose, onSave }) => {
  const [type, setType] = useState<'Caminhada' | 'Corrida'>('Caminhada');
  const [duration, setDuration] = useState(20);
  const [km, setKm] = useState(2.0);
  const [intensity, setIntensity] = useState<'Leve' | 'Moderada' | 'Intensa'>('Leve');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      onSave(duration, type, km);
      onClose();
    }, 2000);
  };

  if (saved) {
    return (
      <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/95 backdrop-blur-xl animate-in fade-in duration-300">
        <div className="text-center space-y-6">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto animate-bounce shadow-[0_0_30px_rgba(34,197,94,0.4)]">
            <CheckCircle2 size={48} className="text-black" />
          </div>
          <div>
            <h3 className="text-3xl font-black italic uppercase tracking-tighter">PERFORMANCE EXTRA!</h3>
            <p className="text-neutral-400 font-bold mt-2">"Você fez além do mínimo. É assim que se <br/><span className="text-green-500 uppercase">destrói a mediocridade.</span>"</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in zoom-in duration-300">
      <div className="w-full max-w-sm bg-neutral-900 border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6">
          <button onClick={onClose} className="text-neutral-500 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <header className="mb-8">
          <div className="flex items-center gap-2 text-green-500 mb-2">
            <Flame size={18} fill="currentColor" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Boost de Performance</span>
          </div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">REGISTRO <span className="text-green-500">CARDIO</span></h2>
        </header>

        <div className="space-y-8 no-scrollbar max-h-[60vh] overflow-y-auto">
          {/* Tipo de Atividade */}
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setType('Caminhada')}
              className={`flex flex-col items-center justify-center gap-2 p-5 rounded-3xl border-2 transition-all ${type === 'Caminhada' ? 'bg-green-600/10 border-green-600' : 'bg-neutral-800 border-transparent'}`}
            >
              <Footprints size={24} className={type === 'Caminhada' ? 'text-green-500' : 'text-neutral-500'} />
              <span className="text-[10px] font-black uppercase">Caminhada</span>
            </button>
            <button 
              onClick={() => setType('Corrida')}
              className={`flex flex-col items-center justify-center gap-2 p-5 rounded-3xl border-2 transition-all ${type === 'Corrida' ? 'bg-green-600/10 border-green-600' : 'bg-neutral-800 border-transparent'}`}
            >
              <Wind size={24} className={type === 'Corrida' ? 'text-green-500' : 'text-neutral-500'} />
              <span className="text-[10px] font-black uppercase">Corrida</span>
            </button>
          </div>

          {/* Quilometragem */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2 text-neutral-500">
                <Ruler size={14} />
                <label className="text-[10px] font-black uppercase tracking-widest">Distância</label>
              </div>
              <span className="text-2xl font-black italic text-green-500">{km.toFixed(1)} KM</span>
            </div>
            <input 
              type="range" 
              min="0.1" 
              max="50.0" 
              step="0.1"
              value={km}
              onChange={(e) => setKm(parseFloat(e.target.value))}
              className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-green-600"
            />
          </div>

          {/* Intensidade */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest block">Intensidade</label>
            <div className="flex gap-2">
              {['Leve', 'Moderada', 'Intensa'].map((i: any) => (
                <button 
                  key={i}
                  onClick={() => setIntensity(i)}
                  className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase transition-all ${intensity === i ? 'bg-green-600 text-black' : 'bg-neutral-800 text-neutral-500'}`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {/* Duração */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2 text-neutral-500">
                <Timer size={14} />
                <label className="text-[10px] font-black uppercase tracking-widest">Duração</label>
              </div>
              <span className="text-2xl font-black italic text-green-500">{duration} MIN</span>
            </div>
            <input 
              type="range" 
              min="5" 
              max="1000" 
              step="5"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-green-600"
            />
          </div>

          <button 
            onClick={handleSave}
            className="w-full bg-green-600 text-black py-5 rounded-2xl font-black text-xl shadow-xl shadow-green-900/20 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Zap size={20} fill="currentColor" />
            MARCAR COMO FEITO
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardioModal;
