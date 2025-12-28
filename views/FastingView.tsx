
import React, { useState, useEffect, useMemo } from 'react';
import { Info, Coffee, Droplets, Leaf, Clock, Settings2, Bell, Zap, CheckCircle2, AlertTriangle, ChevronRight } from 'lucide-react';
import { UserProfile } from '../types';
import { FASTING_MOTIVATION } from '../constants';

interface FastingViewProps {
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

const FastingView: React.FC<FastingViewProps> = ({ user, onUpdateUser }) => {
  const FAST_DURATION_SECONDS = (user.fastingConfig?.duration || 16) * 3600;
  const [now, setNow] = useState(new Date());
  const [showSettings, setShowSettings] = useState(false);
  const [tempStartTime, setTempStartTime] = useState(user.fastingConfig?.startTime || '20:00');

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fastingState = useMemo(() => {
    if (!user.fastingConfig?.enabled) return { isActive: false, remaining: 0, progress: 0, phase: 'OFF' };

    const [hours, minutes] = user.fastingConfig.startTime.split(':').map(Number);
    let start = new Date(now);
    start.setHours(hours, minutes, 0, 0);

    if (start > now) {
      start.setDate(start.getDate() - 1);
    }

    const elapsedSeconds = Math.floor((now.getTime() - start.getTime()) / 1000);
    const remainingSeconds = Math.max(0, FAST_DURATION_SECONDS - elapsedSeconds);
    const progress = Math.min(((FAST_DURATION_SECONDS - remainingSeconds) / FAST_DURATION_SECONDS) * 100, 100);

    let phase = 'Início';
    if (progress > 90) phase = 'Autofagia Máxima';
    else if (progress > 50) phase = 'Cetose';
    else if (progress > 25) phase = 'Glicogênio Baixo';

    return {
      isActive: remainingSeconds > 0,
      isFinished: remainingSeconds === 0,
      remaining: remainingSeconds,
      elapsed: elapsedSeconds,
      progress,
      phase,
      startTimeDisplay: user.fastingConfig.startTime
    };
  }, [now, user.fastingConfig, FAST_DURATION_SECONDS]);

  useEffect(() => {
    if (fastingState.isFinished && !user.tasksToday.fasting) {
      const updatedUser = {
        ...user,
        tasksToday: { ...user.tasksToday, fasting: true },
        history: {
          ...user.history,
          [user.currentDay]: {
            ...(user.history[user.currentDay] || { workout: false, diet: false, cardio: false, date: new Date().toISOString().split('T')[0] }),
            fasting: true,
            completed: user.tasksToday.workout && user.tasksToday.diet
          }
        }
      };
      onUpdateUser(updatedUser);
    }
  }, [fastingState.isFinished]);

  const handleSaveConfig = () => {
    onUpdateUser({
      ...user,
      fastingConfig: {
        ...user.fastingConfig,
        startTime: tempStartTime,
        enabled: true
      }
    });
    setShowSettings(false);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const motivationPhrase = useMemo(() => {
    const seed = Math.floor(now.getTime() / (1000 * 60 * 60));
    return FASTING_MOTIVATION[seed % FASTING_MOTIVATION.length];
  }, [now.getHours()]);

  return (
    <div className="p-6 space-y-8 pb-24 animate-in fade-in duration-500">
      <header className="flex justify-between items-start">
        <div className="space-y-1">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">ESTADO DE <span className="text-red-600">AUTOFAGIA</span></h2>
          <p className="text-neutral-500 text-sm font-bold uppercase tracking-tight">Janela de 16 horas ativada</p>
        </div>
        {/* DESLOCADO PARA ESQUERDA PARA EVITAR CONFLITO COM BOTÃO GLOBAL X */}
        <button 
          onClick={() => setShowSettings(true)}
          className="p-3 bg-neutral-900 border border-white/5 rounded-2xl text-neutral-400 hover:text-white transition-colors mr-10"
        >
          <Settings2 size={20} />
        </button>
      </header>

      <div className="relative flex items-center justify-center py-6">
        <div className="w-80 h-80 rounded-full border-[12px] border-neutral-900 flex flex-col items-center justify-center relative">
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="160" cy="160" r="148"
              fill="none"
              stroke={fastingState.isFinished ? "#22c55e" : "#dc2626"}
              strokeWidth="12"
              strokeDasharray={2 * Math.PI * 148}
              strokeDashoffset={2 * Math.PI * 148 * (1 - fastingState.progress / 100)}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          
          <div className="text-center z-10">
            {fastingState.isFinished ? (
              <div className="animate-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                  <CheckCircle2 size={48} className="text-black" />
                </div>
                <p className="text-2xl font-black uppercase text-green-500 tracking-tighter italic">MISSÃO CUMPRIDA</p>
                <p className="text-neutral-500 text-[10px] font-bold uppercase mt-1">Sua mente venceu a fome</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-600 animate-pulse">EM ANDAMENTO</span>
                </div>
                <p className="text-6xl font-black font-mono tracking-tighter text-white tabular-nums">
                  {formatTime(fastingState.remaining)}
                </p>
                <div className="mt-4 flex flex-col items-center gap-1">
                   <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 flex items-center gap-2">
                      <Zap size={10} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-[10px] font-black uppercase italic text-neutral-400">Fase: {fastingState.phase}</span>
                   </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="bg-neutral-900 rounded-[2rem] border border-white/5 p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-red-600">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Início Diário</p>
            <p className="text-xl font-black italic text-white uppercase">{user.fastingConfig?.startTime}h</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Término Previsto</p>
          <p className="text-xl font-black italic text-neutral-400 uppercase">
            {(() => {
               const [h, m] = (user.fastingConfig?.startTime || '20:00').split(':').map(Number);
               return `${((h + 16) % 24).toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
            })()}h
          </p>
        </div>
      </div>

      <section className="bg-red-600/5 border-l-4 border-red-600 p-6 rounded-r-3xl italic">
        <p className="text-neutral-400 text-xs font-black uppercase tracking-widest mb-2 flex items-center gap-2">
          <Bell size={12} className="text-red-600" /> Mentalidade Elite
        </p>
        <p className="text-lg font-black text-white leading-tight">"{motivationPhrase}"</p>
      </section>

      <section className="bg-neutral-900 rounded-[2.5rem] p-8 border border-white/5">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle size={18} className="text-red-500" />
          <h3 className="font-black uppercase text-xs tracking-widest text-neutral-400">Líquidos Permitidos</h3>
        </div>
        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
          <PermitItem icon={<Droplets size={20} />} label="Água" desc="Hidratação total" />
          <PermitItem icon={<Coffee size={20} />} label="Café Preto" desc="Sem açúcar ou adoçante" />
          <PermitItem icon={<Leaf size={20} />} label="Chás Puros" desc="Sem aditivos" />
          <PermitItem icon={<Zap size={20} />} label="Sais" desc="Pode p/ evitar cãibra" />
        </div>
      </section>

      {showSettings && (
        <div className="fixed inset-0 z-[500] flex items-end justify-center bg-black/90 backdrop-blur-md p-4 animate-in slide-in-from-bottom duration-300">
          <div className="w-full bg-neutral-900 rounded-[3rem] p-8 border border-white/10 space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-black italic uppercase">AJUSTAR CICLO</h3>
              <button onClick={() => setShowSettings(false)} className="text-neutral-500"><CheckCircle2 size={24} /></button>
            </div>
            
            <div className="space-y-4">
              <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest block">Horário de Início do Jejum</label>
              <input 
                type="time" 
                value={tempStartTime}
                onChange={(e) => setTempStartTime(e.target.value)}
                className="w-full bg-black border border-white/10 p-6 rounded-3xl text-4xl font-black text-center focus:border-red-600 outline-none"
              />
              <p className="text-xs text-neutral-500 text-center font-medium italic">
                Recomendamos iniciar após a sua última refeição do dia (geralmente entre 19h e 21h).
              </p>
            </div>

            <button 
              onClick={handleSaveConfig}
              className="w-full bg-red-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-red-900/30 flex items-center justify-center gap-2"
            >
              SALVAR HORÁRIO <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const PermitItem = ({ icon, label, desc }: { icon: React.ReactNode, label: string, desc: string }) => (
  <div className="flex flex-col gap-1">
    <div className="flex items-center gap-2 text-sm text-white font-bold uppercase italic">
      <div className="text-red-600">{icon}</div>
      <span>{label}</span>
    </div>
    <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-tighter pl-7">{desc}</span>
  </div>
);

export default FastingView;
