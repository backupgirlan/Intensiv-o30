
import React, { useState, useMemo } from 'react';
import { UserProfile, UserClass } from '../types';
import { MOTIVATIONAL_PHRASES, MOCK_CHALLENGE_DATA } from '../constants';
import { 
  CheckCircle2, 
  Clock, 
  Dumbbell, 
  Flame, 
  Utensils, 
  Droplet, 
  Plus, 
  Zap, 
  Crown, 
  AlertOctagon, 
  Quote, 
  Lock, 
  X, 
  AlertTriangle, 
  ArrowRight, 
  Hourglass,
  Check
} from 'lucide-react';

interface DashboardViewProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
  onShowVictory: (type: 'daily' | 'evolution', newClass?: UserClass) => void;
  onTabChange: (tab: any) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ user, onUpdateUser, onShowVictory, onTabChange }) => {
  const [water, setWater] = useState(user.dailyWaterIntake || 0);
  const [showWaterModal, setShowWaterModal] = useState(false);
  const [tempWaterTarget, setTempWaterTarget] = useState(user.waterTarget || 3000);
  const [showPendingModal, setShowPendingModal] = useState(false);
  const [checkedExercises, setCheckedExercises] = useState<number[]>([]);
  
  const daysRemaining = 30 - user.currentDay;
  const waterTarget = user.waterTarget || 0;
  const currentDayData = MOCK_CHALLENGE_DATA[user.currentDay - 1];
  
  // Trava de Dia Seguinte: Verifica se o dia de hoje já foi completado
  const todayStr = new Date().toISOString().split('T')[0];
  const isWaitPeriod = user.lastCompletedDate === todayStr;

  const dailyPhrase = useMemo(() => {
    const index = (user.currentDay + new Date().getDate()) % MOTIVATIONAL_PHRASES.length;
    return MOTIVATIONAL_PHRASES[index];
  }, [user.currentDay]);

  const isPerfectDay = user.tasksToday.fasting && user.tasksToday.workout && user.tasksToday.diet;

  const addWater = (amount: number) => {
    if (isWaitPeriod) return;
    if (waterTarget === 0) {
      setShowWaterModal(true);
      return;
    }
    const newWater = Math.min(water + amount, 8000);
    setWater(newWater);
    onUpdateUser({ ...user, dailyWaterIntake: newWater });
  };

  const handleDefineWaterTarget = () => {
    onUpdateUser({ ...user, waterTarget: tempWaterTarget });
    setShowWaterModal(false);
  };

  const toggleTask = (task: keyof typeof user.tasksToday) => {
    if (isWaitPeriod) return;
    
    // Se tentar marcar treino pelo dashboard sem ter validado, abre o modal de emergência
    if (task === 'workout' && !user.tasksToday.workout) {
      setShowPendingModal(true);
      return;
    }

    if (user.tasksToday[task]) return;
    if ('vibrate' in navigator) navigator.vibrate(50);

    const newTasks = { ...user.tasksToday, [task]: true };
    updateUserTasks(newTasks);
  };

  const togglePendingExercise = (index: number) => {
    const newChecked = checkedExercises.includes(index) 
      ? checkedExercises.filter(i => i !== index)
      : [...checkedExercises, index];
    
    setCheckedExercises(newChecked);

    // Se marcou todos os exercícios do dia, valida o treino automaticamente
    if (newChecked.length === currentDayData.workout.length) {
      const newTasks = { ...user.tasksToday, workout: true };
      updateUserTasks(newTasks);
      if ('vibrate' in navigator) navigator.vibrate([50, 30, 50]);
    }
  };

  const updateUserTasks = (newTasks: typeof user.tasksToday) => {
    const updatedUser = {
      ...user,
      tasksToday: newTasks,
      history: {
        ...user.history,
        [user.currentDay]: {
          ...(user.history[user.currentDay] || { cardio: false, date: todayStr }),
          ...newTasks,
          completed: newTasks.fasting && newTasks.workout && newTasks.diet
        }
      }
    };
    onUpdateUser(updatedUser);
  };

  const handleFinishDay = () => {
    if (isWaitPeriod) return;

    if (!isPerfectDay) {
      setShowPendingModal(true);
      return;
    }

    const updatedUser = { ...user };
    updatedUser.streak += 1;
    updatedUser.completedDays += 1;
    updatedUser.weeklyPerfectDays += 1;
    updatedUser.bestStreak = Math.max(updatedUser.bestStreak, updatedUser.streak);

    const oldClass = updatedUser.class;
    if (updatedUser.streak >= 30) updatedUser.class = UserClass.A;
    else if (updatedUser.streak >= 14) updatedUser.class = UserClass.B;
    else if (updatedUser.streak >= 7) updatedUser.class = UserClass.C;
    else updatedUser.class = UserClass.D;

    if (updatedUser.streak >= 30) updatedUser.elite = true;

    updatedUser.tasksToday = { fasting: false, workout: false, diet: false };
    updatedUser.currentDay = Math.min(updatedUser.currentDay + 1, 30);
    updatedUser.dailyWaterIntake = 0;
    updatedUser.lastCompletedDate = todayStr;
    updatedUser.fastingStartTime = null;

    onUpdateUser(updatedUser);
    onShowVictory(updatedUser.class !== oldClass ? 'evolution' : 'daily', updatedUser.class);
  };

  const waterProgress = waterTarget > 0 ? Math.min((water / waterTarget) * 100, 100) : 0;

  return (
    <div className={`p-6 space-y-8 animate-in fade-in duration-500 ${user.elite ? 'border-t-4 border-yellow-500/30' : ''}`}>
      
      {/* Trava Visual de Dia Seguinte */}
      {isWaitPeriod && (
        <div className="bg-blue-600/10 border border-blue-500/30 p-5 rounded-[2.5rem] flex items-center gap-4 animate-in slide-in-from-top duration-500">
          <div className="bg-blue-600 p-2.5 rounded-xl text-white">
            <Hourglass size={20} className="animate-spin-slow" />
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-black uppercase text-blue-500 tracking-widest">Descanso Estratégico</p>
            <p className="text-xs font-bold text-white leading-tight">Você já venceu hoje. O Dia {user.currentDay} abre após a meia-noite.</p>
          </div>
        </div>
      )}

      <section className={`space-y-4 ${isWaitPeriod ? 'opacity-50 grayscale' : ''}`}>
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <p className="text-red-600 font-black uppercase text-sm tracking-widest">MISSÃO DIA {user.currentDay}</p>
            <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${user.elite ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'bg-red-600/10 text-red-600'}`}>
              {user.elite ? <Crown size={14} fill="currentColor" /> : <Zap size={14} fill="currentColor" />}
              <span className="text-xs font-black uppercase tracking-tighter">{user.streak} DIAS</span>
            </div>
          </div>
          <h2 className="text-4xl font-black uppercase leading-none italic tracking-tighter">
            DISCIPLINA <br/><span className={user.elite ? 'text-yellow-500' : 'text-red-600'}>OU NADA.</span>
          </h2>
        </div>

        <div className="bg-neutral-900/50 border-l-4 border-red-600 p-4 rounded-r-2xl italic flex gap-3 shadow-xl">
          <Quote size={20} className="text-red-600 shrink-0 mt-1 opacity-50" />
          <p className="text-neutral-300 font-bold text-sm leading-tight">"{dailyPhrase}"</p>
        </div>
      </section>

      <div className={`grid grid-cols-2 gap-4 ${isWaitPeriod ? 'opacity-50' : ''}`}>
        <div className="bg-neutral-900 p-6 rounded-[2.5rem] border border-white/5 flex flex-col justify-between aspect-square">
          <Flame className="text-red-600" size={32} />
          <div>
            <p className="text-5xl font-black italic tracking-tighter leading-none">{daysRemaining}</p>
            <p className="text-neutral-500 text-[10px] font-black uppercase tracking-widest mt-1">Dias p/ Glória</p>
          </div>
        </div>
        <div className="bg-neutral-900 p-6 rounded-[2.5rem] border border-white/5 flex flex-col justify-between aspect-square relative overflow-hidden">
          <div className={`p-3 rounded-2xl inline-block w-fit ${user.class === UserClass.A ? 'bg-yellow-500 text-black glow-gold' : 'bg-neutral-800 text-neutral-500'}`}>
            {user.class === UserClass.A ? <Crown size={24} /> : <Zap size={24} fill="currentColor" />}
          </div>
          <div>
            <p className={`text-xl font-black uppercase italic ${user.class === UserClass.A ? 'text-yellow-500' : ''}`}>CLASSE {user.class}</p>
            <p className="text-neutral-500 text-[10px] font-black uppercase tracking-widest">Nível Atual</p>
          </div>
        </div>
      </div>

      <section className={`bg-neutral-900 border border-white/5 p-8 rounded-[2.5rem] relative overflow-hidden shadow-2xl ${isWaitPeriod ? 'opacity-50' : ''}`}>
        <div className="absolute top-0 left-0 w-1.5 h-full bg-red-600" />
        <h3 className="text-xs font-black text-neutral-500 uppercase mb-6 tracking-[0.3em]">Checklist de Honra</h3>
        <div className="space-y-6">
          <TaskItem label="Jejum 16h" completed={user.tasksToday.fasting} icon={<Clock size={22} />} onClick={() => toggleTask('fasting')} disabled={isWaitPeriod} />
          <TaskItem label="Treino Diário" completed={user.tasksToday.workout} icon={<Dumbbell size={22} />} onClick={() => toggleTask('workout')} isRestricted={true} disabled={isWaitPeriod} />
          <TaskItem label="Dieta 100%" completed={user.tasksToday.diet} icon={<Utensils size={22} />} onClick={() => toggleTask('diet')} disabled={isWaitPeriod} />
        </div>
      </section>

      {/* Checklist de Emergência no Modal de Pendência */}
      {showPendingModal && (
        <div className="fixed inset-0 z-[250] flex items-end justify-center bg-black/95 backdrop-blur-md p-4 animate-in slide-in-from-bottom duration-300">
          <div className="w-full max-w-md bg-neutral-900 border border-red-600/30 rounded-[3rem] p-8 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] relative">
            <button onClick={() => setShowPendingModal(false)} className="absolute top-8 right-8 text-neutral-500 hover:text-white transition-colors"><X size={24} /></button>

            <header className="mb-6">
              <div className="flex items-center gap-2 text-red-600 mb-1">
                <AlertTriangle size={18} />
                <h3 className="text-[10px] font-black uppercase tracking-widest">Pendência Crítica</h3>
              </div>
              <h2 className="text-3xl font-black italic uppercase tracking-tighter">FINALIZE O <span className="text-red-600">TREINO</span></h2>
              <p className="text-neutral-500 text-xs font-bold uppercase mt-1">Marque os exercícios realizados para selar o dia</p>
            </header>

            {!user.tasksToday.workout ? (
              <div className="space-y-3 mb-8 max-h-[40vh] overflow-y-auto no-scrollbar pr-1">
                {currentDayData.workout.map((ex, idx) => {
                  const isChecked = checkedExercises.includes(idx);
                  return (
                    <button 
                      key={idx} 
                      onClick={() => togglePendingExercise(idx)}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${isChecked ? 'bg-green-600/10 border-green-600/40' : 'bg-neutral-800 border-white/5'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${isChecked ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-600'}`} />
                        <span className={`text-sm font-black uppercase italic ${isChecked ? 'text-green-500' : 'text-white'}`}>{ex.name}</span>
                      </div>
                      <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center ${isChecked ? 'bg-green-500 border-green-500' : 'border-neutral-700'}`}>
                        {isChecked && <Check size={14} className="text-black" strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="bg-green-600/10 border border-green-600/30 p-6 rounded-3xl text-center mb-8 animate-in zoom-in duration-300">
                <CheckCircle2 size={40} className="text-green-500 mx-auto mb-3" />
                <p className="text-green-500 font-black uppercase italic">Treino Validado com Sucesso!</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => { setShowPendingModal(false); onTabChange('workouts'); }} 
                className="bg-neutral-800 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest active:scale-95 transition-all"
              >
                VER PLANILHA COMPLETA
              </button>
              <button 
                onClick={() => { if(isPerfectDay) { setShowPendingModal(false); handleFinishDay(); } }}
                disabled={!isPerfectDay}
                className={`py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${isPerfectDay ? 'bg-red-600 text-white shadow-xl shadow-red-900/40 active:scale-95' : 'bg-neutral-800 text-neutral-600 cursor-not-allowed'}`}
              >
                CONCLUIR MISSÃO
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Popup de Meta de Água */}
      {showWaterModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/95 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-neutral-900 border border-white/10 rounded-[3rem] p-8 shadow-2xl">
            <h3 className="text-2xl font-black italic uppercase text-center mb-6">BLINDAR META DE ÁGUA</h3>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[2000, 3000, 4000, 5000].map(val => (
                <button 
                  key={val} 
                  onClick={() => setTempWaterTarget(val)} 
                  className={`py-4 rounded-2xl font-black transition-all ${tempWaterTarget === val ? 'bg-blue-600 text-white scale-105 shadow-lg shadow-blue-900/40' : 'bg-neutral-800 text-neutral-500'}`}
                >
                  {(val/1000).toFixed(1)}L
                </button>
              ))}
            </div>
            <button onClick={handleDefineWaterTarget} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-blue-900/40 active:scale-95 transition-all">SALVAR E INICIAR</button>
          </div>
        </div>
      )}

      {/* Botão Principal de Finalização do Dia */}
      <button 
        onClick={handleFinishDay}
        disabled={isWaitPeriod}
        className={`w-full py-6 rounded-3xl font-black text-2xl shadow-2xl transition-all active:scale-95 sticky bottom-0 z-10 flex items-center justify-center gap-3 ${
          isWaitPeriod 
            ? 'bg-neutral-800 text-neutral-600 cursor-not-allowed opacity-50' 
            : isPerfectDay 
              ? (user.elite ? 'bg-yellow-500 text-black glow-gold' : 'bg-red-600 text-white shadow-red-900/40') 
              : 'bg-neutral-800 text-neutral-500'
        }`}
      >
        {isWaitPeriod ? (
          <><Lock size={20}/> VOLTE AMANHÃ</>
        ) : isPerfectDay ? (
          'CONCLUIR MISSÃO'
        ) : (
          <><AlertOctagon size={24}/> MISSÃO PENDENTE</>
        )}
      </button>
    </div>
  );
};

const TaskItem = ({ label, completed, icon, onClick, isRestricted, disabled }: any) => (
  <button 
    onClick={onClick} 
    disabled={completed || disabled} 
    className={`flex items-center justify-between w-full group transition-all ${completed ? 'opacity-40 cursor-default' : 'active:scale-95'} ${disabled ? 'pointer-events-none' : ''}`}
  >
    <div className="flex items-center gap-4">
      <div className={`transition-colors duration-300 ${completed ? 'text-green-500' : 'text-neutral-700'}`}>{icon}</div>
      <div className="flex flex-col text-left">
        <span className={`text-lg font-black italic uppercase transition-all ${completed ? 'line-through text-neutral-700' : 'text-white'}`}>{label}</span>
        {isRestricted && !completed && <span className="text-[8px] font-black text-red-600 uppercase tracking-widest">Validar no modal ou aba Treinos</span>}
      </div>
    </div>
    <div className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${completed ? 'bg-green-500 border-green-500' : 'border-neutral-800'}`}>
      {completed ? <CheckCircle2 size={18} className="text-black" /> : isRestricted ? <Lock size={12} className="text-neutral-700" /> : null}
    </div>
  </button>
);

export default DashboardView;
