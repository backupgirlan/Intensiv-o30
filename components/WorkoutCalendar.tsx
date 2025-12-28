
import React from 'react';
import { UserProfile, DayHistoryRecord } from '../types';
import { Check, X, AlertCircle, Lock } from 'lucide-react';

interface WorkoutCalendarProps {
  user: UserProfile;
  onDayClick: (day: number) => void;
}

const WorkoutCalendar: React.FC<WorkoutCalendarProps> = ({ user, onDayClick }) => {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const getDayStatus = (day: number) => {
    if (day > user.currentDay) return 'future';
    if (day === user.currentDay) return 'current';
    
    const record = user.history[day];
    if (!record) return 'missed';

    const tasksDone = [record.fasting, record.workout, record.diet].filter(Boolean).length;
    if (tasksDone === 3) return 'perfect';
    if (tasksDone > 0) return 'partial';
    return 'missed';
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'perfect': return 'bg-green-600/20 border-green-600 text-green-500';
      case 'partial': return 'bg-yellow-600/20 border-yellow-600 text-yellow-500';
      case 'missed': return 'bg-red-600/20 border-red-600 text-red-500';
      case 'current': return 'bg-white/10 border-white text-white shadow-lg scale-105 z-10';
      default: return 'bg-neutral-900 border-white/5 text-neutral-600';
    }
  };

  const getStatusIcon = (status: string, day: number) => {
    if (user.plan === 'FREE' && day > 7) return <Lock size={10} />;
    switch (status) {
      case 'perfect': return <Check size={12} className="mt-0.5" />;
      case 'partial': return <AlertCircle size={12} className="mt-0.5" />;
      case 'missed': return <X size={12} className="mt-0.5" />;
      default: return null;
    }
  };

  return (
    <div className="bg-neutral-900/50 border border-white/5 p-6 rounded-[2.5rem] space-y-4">
      <div className="flex justify-between items-center px-2">
        <h3 className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em]">Jornada de 30 Dias</h3>
        <div className="flex gap-2">
           <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500"></div><span className="text-[8px] font-bold text-neutral-600">FULL</span></div>
           <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-yellow-500"></div><span className="text-[8px] font-bold text-neutral-600">PART</span></div>
        </div>
      </div>
      
      <div className="grid grid-cols-6 gap-2">
        {days.map((day) => {
          const status = getDayStatus(day);
          const isLocked = user.plan === 'FREE' && day > 7;
          
          return (
            <button
              key={day}
              onClick={() => onDayClick(day)}
              className={`aspect-square rounded-xl border flex flex-col items-center justify-center transition-all active:scale-90 ${getStatusStyles(status)} ${isLocked ? 'opacity-30' : ''}`}
            >
              <span className="text-[8px] font-black uppercase tracking-tighter opacity-60">D{day}</span>
              {getStatusIcon(status, day)}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default WorkoutCalendar;
