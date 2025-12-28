
import React, { useState } from 'react';
import { UserProfile, DayData } from '../types';
import { MOCK_CHALLENGE_DATA } from '../constants';
import { Lock, Check, CheckCircle2, X, AlertCircle } from 'lucide-react';

interface ChallengeViewProps {
  user: UserProfile;
  onUpdateUser?: (user: UserProfile) => void;
}

const ChallengeView: React.FC<ChallengeViewProps> = ({ user, onUpdateUser }) => {
  const [selectedDay, setSelectedDay] = useState<DayData | null>(null);

  const phases = [
    { name: 'Adaptação', range: [1, 7], color: 'text-blue-500' },
    { name: 'Aceleração', range: [8, 14], color: 'text-green-500' },
    { name: 'Intensificação', range: [15, 21], color: 'text-yellow-500' },
    { name: 'Definição', range: [22, 30], color: 'text-red-600' }
  ];

  const handleDayClick = (day: DayData) => {
    // Trava de Plano Free
    if (user.plan === 'FREE' && day.day > 7) {
      return;
    }
    
    // Trava Cronológica: Bloqueia visualização de detalhes de dias futuros
    if (day.day > user.currentDay) {
      return;
    }

    setSelectedDay(day);
  };

  return (
    <div className="p-6 pb-24 animate-in fade-in duration-500">
      <header className="mb-8">
        <h2 className="text-3xl font-black italic uppercase mb-2 tracking-tighter">CALENDÁRIO DE <span className="text-red-600">GUERRA</span></h2>
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
          {phases.map(p => (
            <span key={p.name} className={`whitespace-nowrap text-[10px] font-black uppercase px-3 py-1 bg-white/5 rounded-full ${p.color}`}>
              {p.name}
            </span>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-5 gap-3">
        {MOCK_CHALLENGE_DATA.map((day) => {
          const isFuture = day.day > user.currentDay;
          const isCurrent = day.day === user.currentDay;
          const isLockedByPlan = user.plan === 'FREE' && day.day > 7;
          const record = user.history[day.day];
          const isPerfect = record?.completed;
          const isPartial = record && !record.completed;

          return (
            <button
              key={day.day}
              onClick={() => handleDayClick(day)}
              disabled={isFuture || isLockedByPlan}
              className={`
                aspect-square rounded-xl border flex flex-col items-center justify-center transition-all
                ${isFuture || isLockedByPlan ? 'bg-neutral-900 border-white/5 opacity-40 grayscale cursor-not-allowed' : 'active:scale-95'}
                ${isPerfect ? 'bg-green-600/20 border-green-600 shadow-[0_0_15px_rgba(34,197,94,0.1)]' : isPartial ? 'bg-yellow-600/20 border-yellow-600' : 'bg-neutral-900 border-white/10'}
                ${isCurrent ? 'border-2 border-white scale-105 shadow-[0_0_20px_rgba(255,255,255,0.15)] z-10' : ''}
              `}
            >
              <span className="text-[10px] font-bold text-neutral-500 uppercase">Dia</span>
              <span className="text-xl font-black">{day.day}</span>
              {(isFuture || isLockedByPlan) ? (
                <Lock size={10} className="mt-1 text-neutral-600" />
              ) : isPerfect ? (
                <Check size={12} className="mt-1 text-green-500" />
              ) : null}
            </button>
          );
        })}
      </div>

      {selectedDay && (
        <div className="fixed inset-0 z-[200] bg-black/98 flex flex-col animate-in slide-in-from-bottom duration-300">
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/50 backdrop-blur-xl">
            <h3 className="text-2xl font-black uppercase italic tracking-tighter">REGISTRO DIA {selectedDay.day}</h3>
            <button onClick={() => setSelectedDay(null)} className="text-neutral-500 hover:text-white transition-colors p-2">
              <X size={28} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-8 space-y-8 pb-32">
            <div className="space-y-1">
              <p className="text-red-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <AlertCircle size={12} /> Foco da Missão
              </p>
              <p className="text-3xl font-black italic uppercase tracking-tighter leading-none">{selectedDay.objective}</p>
            </div>

            <div className="bg-neutral-900 p-8 rounded-[2.5rem] border border-white/5 space-y-6 shadow-2xl">
              <h4 className="font-black text-[10px] uppercase text-neutral-500 tracking-widest">Resumo de Tarefas</h4>
              <div className="space-y-4">
                {selectedDay.checklist.map(item => {
                  const record = user.history[selectedDay.day];
                  let isDone = false;
                  if (selectedDay.day === user.currentDay) {
                     if (item === "Treino concluído") isDone = user.tasksToday.workout;
                     if (item === "Refeições seguidas à risca") isDone = user.tasksToday.diet;
                     if (item === "Jejum 16h respeitado") isDone = user.tasksToday.fasting;
                  } else if (record) {
                     if (item === "Treino concluído") isDone = record.workout;
                     if (item === "Refeições seguidas à risca") isDone = record.diet;
                     if (item === "Jejum 16h respeitado") isDone = record.fasting;
                  }

                  return (
                    <div key={item} className="flex items-center justify-between">
                      <span className={`text-sm font-bold uppercase italic transition-all ${isDone ? 'text-neutral-500 line-through' : 'text-white'}`}>
                        {item}
                      </span>
                      {isDone ? (
                        <CheckCircle2 size={18} className="text-green-500" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-neutral-800" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-neutral-900/50 p-6 rounded-3xl border border-white/5">
                <h4 className="text-[10px] font-black uppercase text-neutral-500 mb-2 tracking-widest">Nota de Disciplina</h4>
                <p className="text-xs text-neutral-400 font-bold italic leading-tight">
                    O histórico de dias passados é mantido para sua conferência. A elite não altera o passado, constrói o futuro no dia de hoje.
                </p>
            </div>
            
            <button 
              onClick={() => setSelectedDay(null)}
              className="w-full bg-red-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-red-900/40 active:scale-95 transition-all"
            >
              VOLTAR AO COMANDO
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChallengeView;
