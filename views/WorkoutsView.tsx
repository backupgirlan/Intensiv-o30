
import React, { useState } from 'react';
import { UserProfile, WorkoutLocation, WorkoutAction, AthleteRank } from '../types';
import { MOCK_CHALLENGE_DATA, ATHLETE_RANK_CONFIG } from '../constants';
import { Dumbbell, Home, Play, Info, Footprints, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';
import ExerciseVideoModal from '../components/ExerciseVideoModal';
import CardioModal from '../components/CardioModal';
import WorkoutCalendar from '../components/WorkoutCalendar';
import DaySummaryModal from '../components/DaySummaryModal';
import RankAchievementModal from '../components/RankAchievementModal';

interface WorkoutsViewProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

const WorkoutsView: React.FC<WorkoutsViewProps> = ({ user, onUpdateUser }) => {
  const [selectedExercise, setSelectedExercise] = useState<WorkoutAction | null>(null);
  const [showCardioModal, setShowCardioModal] = useState(false);
  const [inspectDay, setInspectDay] = useState<number | null>(null);
  const [showCheckAnimation, setShowCheckAnimation] = useState(false);
  const [newRankUnlocked, setNewRankUnlocked] = useState<AthleteRank | null>(null);

  const currentDayData = MOCK_CHALLENGE_DATA[user.currentDay - 1];

  const getCardioSuggestion = () => {
    if (user.currentDay <= 7) return { type: 'Caminhada', time: '20-30 min', desc: 'Adaptação Metabólica' };
    if (user.currentDay <= 14) return { type: 'Caminhada Rápida', time: '20 min', desc: 'Queima Acelerada' };
    if (user.currentDay <= 21) return { type: 'Corrida Moderada', time: '25-30 min', desc: 'Intensificação' };
    return { type: 'HIIT Outdoor', time: '20 min', desc: 'Definição Extrema' };
  };

  const suggestion = getCardioSuggestion();

  const handleToggleWorkout = () => {
    if (user.tasksToday.workout) return;

    if ('vibrate' in navigator) navigator.vibrate(50);
    
    setShowCheckAnimation(true);
    setTimeout(() => setShowCheckAnimation(false), 1500);

    const updatedUser = {
      ...user,
      tasksToday: { ...user.tasksToday, workout: true },
      history: {
        ...user.history,
        [user.currentDay]: {
          ...(user.history[user.currentDay] || { fasting: false, diet: false, cardio: false, date: new Date().toISOString().split('T')[0] }),
          workout: true,
          completed: user.tasksToday.fasting && true && user.tasksToday.diet
        }
      }
    };
    onUpdateUser(updatedUser);
  };

  const handleSaveCardio = (minutes: number, type: string, km: number) => {
    const prevKm = user.cardioStats?.totalKm || 0;
    const newTotalKm = parseFloat((prevKm + km).toFixed(1));
    const unlockedMilestones = user.cardioStats?.unlockedMilestones || [];
    
    let nextRank = user.cardioStats?.athleteRank || AthleteRank.RECRUTA;
    let achievementToTrigger: AthleteRank | null = null;

    const rankThresholds = [
      { rank: AthleteRank.INICIANTE, km: 10 },
      { rank: AthleteRank.BRONZE, km: 20 },
      { rank: AthleteRank.PRATA, km: 30 },
      { rank: AthleteRank.OURO, km: 40 },
      { rank: AthleteRank.LENDARIO, km: 50 },
    ];

    for (const threshold of rankThresholds) {
      if (newTotalKm >= threshold.km && !unlockedMilestones.includes(threshold.km)) {
        nextRank = threshold.rank;
        unlockedMilestones.push(threshold.km);
        achievementToTrigger = threshold.rank;
      }
    }

    const updatedUser = {
      ...user,
      cardioStats: {
        totalSessions: (user.cardioStats?.totalSessions || 0) + 1,
        totalMinutes: (user.cardioStats?.totalMinutes || 0) + minutes,
        totalKm: newTotalKm,
        athleteRank: nextRank,
        unlockedMilestones: unlockedMilestones,
        lastCardioDate: new Date().toISOString().split('T')[0]
      },
      history: {
        ...user.history,
        [user.currentDay]: {
          ...(user.history[user.currentDay] || { fasting: false, workout: false, diet: false, date: new Date().toISOString().split('T')[0] }),
          cardio: true
        }
      }
    };
    onUpdateUser(updatedUser);

    if (achievementToTrigger) {
      setNewRankUnlocked(achievementToTrigger);
    }
  };

  return (
    <div className="p-6 space-y-8 pb-24 animate-in fade-in duration-500">
      <WorkoutCalendar user={user} onDayClick={(day) => setInspectDay(day)} />

      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">TREINO <span className="text-red-600">AGRESSIVO</span></h2>
          <p className="text-neutral-500 text-sm mt-1">Conforto é o inimigo do progresso.</p>
        </div>
        {/* DESLOCADO PARA ESQUERDA PARA ACOMODAR BOTÃO GLOBAL X */}
        <div className="flex items-center gap-2 bg-neutral-900 px-3 py-1 rounded-full border border-white/10 mr-12">
          {user.trainingType === WorkoutLocation.HOME ? <Home size={12} /> : <Dumbbell size={12} />}
          <span className="text-[10px] font-black uppercase">{user.trainingType === WorkoutLocation.HOME ? 'Casa' : 'Academia'}</span>
        </div>
      </header>

      <div className="grid gap-4">
        {currentDayData.workout.map((exercise, idx) => (
          <div key={idx} className="bg-neutral-900 p-6 rounded-3xl border border-white/5 flex justify-between items-center group">
            <div className="space-y-1">
              <h3 className="text-xl font-black italic tracking-tight">{exercise.name}</h3>
              <div className="flex gap-4 text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                <span>{exercise.sets} Séries</span>
                <span>{exercise.reps} Reps</span>
                <span className="text-red-500">Desc: {exercise.rest}</span>
              </div>
            </div>
            <button 
              onClick={() => setSelectedExercise(exercise)}
              className="w-10 h-10 bg-red-600/10 rounded-full flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all active:scale-90"
            >
              <Play size={16} fill="currentColor" />
            </button>
          </div>
        ))}
      </div>

      <section className="bg-neutral-900 border border-green-600/20 p-8 rounded-[2.5rem] relative overflow-hidden group shadow-2xl shadow-green-900/5">
        <div className="absolute top-0 right-0 p-6 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-700">
          <Footprints size={80} className="text-green-500" />
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={16} className="text-green-500" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-green-500">Cardio Opcional (Boost)</h3>
        </div>

        <div className="mb-6">
          <p className="text-neutral-400 text-[10px] font-black uppercase tracking-widest mb-1">Sugestão de Hoje:</p>
          <div className="flex items-baseline gap-2">
            <h4 className="text-2xl font-black italic uppercase tracking-tighter">{suggestion.type}</h4>
            <span className="text-green-500 font-black italic">{suggestion.time}</span>
          </div>
          <p className="text-neutral-500 text-xs mt-1 font-semibold italic">Fase {suggestion.desc}</p>
        </div>

        <button 
          onClick={() => setShowCardioModal(true)}
          className="w-full bg-green-600/10 border border-green-600/30 text-green-500 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-green-600 hover:text-black transition-all active:scale-95"
        >
          REGISTRAR ATIVIDADE EXTRA <ChevronRight size={18} />
        </button>
      </section>

      <div className="sticky bottom-4 z-20">
        <button 
          onClick={handleToggleWorkout}
          disabled={user.tasksToday.workout}
          className={`w-full py-6 rounded-3xl font-black text-2xl shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3 relative overflow-hidden ${
            user.tasksToday.workout ? 'bg-green-600 text-black cursor-default' : 'bg-red-600 text-white'
          }`}
        >
          {user.tasksToday.workout ? (
            <><CheckCircle2 size={24} /> TREINO REGISTRADO</>
          ) : (
            'MARCAR TREINO FEITO'
          )}
          
          {showCheckAnimation && (
            <div className="absolute inset-0 bg-white/20 flex items-center justify-center animate-out fade-out duration-1000">
              <CheckCircle2 size={60} className="animate-in zoom-in duration-300" />
            </div>
          )}
        </button>
      </div>

      {selectedExercise && (
        <ExerciseVideoModal 
          exercise={selectedExercise} 
          onClose={() => setSelectedExercise(null)} 
        />
      )}

      {showCardioModal && (
        <CardioModal 
          onClose={() => setShowCardioModal(false)}
          onSave={handleSaveCardio}
        />
      )}

      {inspectDay && (
        <DaySummaryModal 
          day={inspectDay} 
          user={user} 
          onClose={() => setInspectDay(null)} 
        />
      )}

      {newRankUnlocked && (
        <RankAchievementModal 
          rank={newRankUnlocked}
          km={user.cardioStats.totalKm}
          onClose={() => setNewRankUnlocked(null)}
        />
      )}
    </div>
  );
};

export default WorkoutsView;
