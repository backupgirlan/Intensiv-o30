
import React from 'react';
import { X, CheckCircle2, XCircle, Clock, Utensils, Dumbbell, Footprints, Zap } from 'lucide-react';
import { UserProfile, DayHistoryRecord } from '../types';
import { MOCK_CHALLENGE_DATA } from '../constants';

interface DaySummaryModalProps {
  day: number;
  user: UserProfile;
  onClose: () => void;
}

const DaySummaryModal: React.FC<DaySummaryModalProps> = ({ day, user, onClose }) => {
  const record = user.history[day] || { fasting: false, workout: false, diet: false, cardio: false };
  const planned = MOCK_CHALLENGE_DATA[day - 1];
  const isFuture = day > user.currentDay;

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/95 backdrop-blur-xl p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-sm bg-neutral-900 border border-white/10 rounded-[3rem] p-8 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-neutral-500">
          <X size={24} />
        </button>

        <header className="mb-8">
          <p className="text-red-600 font-black uppercase text-[10px] tracking-[0.2em] mb-1">Resumo de Batalha</p>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter">DIA {day}</h2>
        </header>

        {isFuture ? (
          <div className="py-12 text-center space-y-4">
            <Clock size={48} className="mx-auto text-neutral-800" />
            <p className="text-neutral-500 font-bold uppercase text-xs">Este dia ainda não chegou. <br/>Mantenha o foco no hoje.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-4">
              <StatusItem icon={<Clock size={20} />} label="Jejum 16h" status={record.fasting} />
              <StatusItem icon={<Dumbbell size={20} />} label="Treino de Força" status={record.workout} />
              <StatusItem icon={<Utensils size={20} />} label="Dieta Agressiva" status={record.diet} />
              <div className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${record.cardio ? 'bg-green-600/10 border-green-600/30' : 'bg-neutral-800/50 border-transparent'}`}>
                <div className="flex items-center gap-3">
                  <Footprints size={20} className={record.cardio ? 'text-green-500' : 'text-neutral-600'} />
                  <span className={`text-sm font-black uppercase italic ${record.cardio ? 'text-white' : 'text-neutral-600'}`}>Cardio Extra</span>
                </div>
                {record.cardio ? <Zap size={16} className="text-green-500 fill-green-500" /> : <span className="text-[8px] font-black text-neutral-700 uppercase">OFF</span>}
              </div>
            </div>

            <div className="bg-neutral-800/50 p-6 rounded-3xl border border-white/5">
              <h4 className="text-[10px] font-black uppercase text-neutral-500 mb-3 tracking-widest">Treino Planejado</h4>
              <p className="text-lg font-black italic text-white uppercase leading-none">{planned.objective}</p>
              <div className="mt-3 flex gap-2">
                 {planned.workout.slice(0, 3).map((ex, i) => (
                   <span key={i} className="text-[8px] font-bold bg-white/5 px-2 py-1 rounded text-neutral-400 uppercase">{ex.name}</span>
                 ))}
              </div>
            </div>

            <button 
              onClick={onClose}
              className="w-full bg-white text-black py-4 rounded-2xl font-black text-lg active:scale-95 transition-all"
            >
              FECHAR RELATÓRIO
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const StatusItem = ({ icon, label, status }: { icon: any, label: string, status: boolean }) => (
  <div className={`flex items-center justify-between p-4 rounded-2xl border ${status ? 'bg-white/5 border-white/10' : 'bg-neutral-800/30 border-dashed border-neutral-800'}`}>
    <div className="flex items-center gap-3">
      <div className={status ? 'text-red-600' : 'text-neutral-600'}>{icon}</div>
      <span className={`text-sm font-black uppercase italic ${status ? 'text-white' : 'text-neutral-600'}`}>{label}</span>
    </div>
    {status ? <CheckCircle2 size={20} className="text-green-500" /> : <XCircle size={20} className="text-neutral-800" />}
  </div>
);

export default DaySummaryModal;
