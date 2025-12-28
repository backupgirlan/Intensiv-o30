
import React, { useState } from 'react';
import { ChevronRight, Dumbbell, Home, Shield, Sparkles } from 'lucide-react';
import { PlanType, WorkoutLocation, UserProfile, UserClass, AthleteRank } from '../types';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    weight: 0,
    targetWeight: 0,
    location: WorkoutLocation.HOME,
    plan: PlanType.FREE
  });

  const nextStep = () => setStep(s => s + 1);

  const handleFinish = () => {
    const nowStr = new Date().toISOString().split('T')[0];
    const profile: UserProfile = {
      name: formData.name,
      email: '',
      plan: formData.plan,
      trainingType: formData.location,
      currentDay: 1,
      streak: 0,
      bestStreak: 0,
      class: UserClass.D,
      lastCompletedDate: null,
      lastCheckDate: nowStr,
      weeklyPerfectDays: 0,
      completedDays: 0,
      failures: 0,
      elite: false,
      weight: formData.weight,
      targetWeight: formData.targetWeight,
      dailyWaterIntake: 0,
      tasksToday: { fasting: false, workout: false, diet: false },
      fastingStartTime: null,
      fastingConfig: { startTime: '20:00', duration: 16, enabled: true },
      cardioStats: { 
        totalSessions: 0, 
        totalMinutes: 0, 
        totalKm: 0, 
        athleteRank: AthleteRank.RECRUTA, 
        unlockedMilestones: [], 
        lastCardioDate: null 
      },
      history: {}
    };
    onComplete(profile);
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white p-8 max-w-md mx-auto relative overflow-hidden">
      <div className="flex-1 flex flex-col justify-center">
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom duration-500 flex flex-col items-center text-center">
            {/* Logomarca superior centralizada */}
            <div className="mb-8">
              <img 
                src="logo.png" 
                alt="GB Logo" 
                className="w-32 h-32 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>

            <h1 className="text-5xl font-black italic tracking-tighter mb-4 leading-none uppercase">
              SEJA <br/><span className="text-red-600">IMPLACÁVEL</span>
            </h1>
            <p className="text-neutral-400 text-lg mb-8">30 dias separam você da sua melhor versão. Você está pronto para o esforço que gera orgulho?</p>
            
            <button 
              onClick={nextStep}
              className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-2 mb-12 shadow-xl"
            >
              VAMOS COMEÇAR <ChevronRight size={20} />
            </button>

            <footer className="absolute bottom-6 left-0 right-0 text-center">
              <p className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest">
                Todos os direitos reservados <br/>
                <span className="text-neutral-400">Girlan Bârreto</span>
              </p>
            </footer>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right duration-500">
            <h2 className="text-3xl font-black mb-6 uppercase tracking-tighter italic">ONDE SERÁ A <br/><span className="text-red-600">BATALHA?</span></h2>
            <div className="grid gap-4">
              <button 
                onClick={() => { setFormData({...formData, location: WorkoutLocation.HOME}); nextStep(); }}
                className="flex items-center gap-4 p-6 bg-neutral-900 border border-white/5 rounded-3xl hover:border-red-600 transition-colors"
              >
                <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center">
                  <Home className="text-red-500" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-xl uppercase italic">Em Casa</h3>
                  <p className="text-neutral-500 text-sm">HIIT e Calistenia Agressiva.</p>
                </div>
              </button>
              <button 
                onClick={() => { setFormData({...formData, location: WorkoutLocation.GYM}); nextStep(); }}
                className="flex items-center gap-4 p-6 bg-neutral-900 border border-white/5 rounded-3xl hover:border-red-600 transition-colors"
              >
                <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center">
                  <Dumbbell className="text-red-500" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-xl uppercase italic">Na Academia</h3>
                  <p className="text-neutral-500 text-sm">Pesos livres e Cargas máximas.</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right duration-500">
            <h2 className="text-3xl font-black mb-6 uppercase tracking-tighter italic">NÍVEL DE <br/><span className="text-red-600">COMPROMISSO</span></h2>
            <div className="grid gap-4">
              <button 
                onClick={() => { setFormData({...formData, plan: PlanType.FREE}); nextStep(); }}
                className="flex items-center gap-4 p-6 bg-neutral-900 border border-white/5 rounded-3xl"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-neutral-800 rounded-full">
                  <Shield className="text-neutral-500" size={20} />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-xl uppercase italic">Gratuito</h3>
                  <p className="text-neutral-500 text-sm">7 dias iniciais.</p>
                </div>
              </button>
              <button 
                onClick={() => { setFormData({...formData, plan: PlanType.PREMIUM}); nextStep(); }}
                className="flex items-center gap-4 p-6 bg-red-600 rounded-[2rem] border-2 border-red-500 shadow-xl shadow-red-900/20"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full">
                  <Sparkles className="text-white fill-white" size={20} />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-xl uppercase italic">Premium Hardcore</h3>
                  <p className="text-white/80 text-sm">30 dias + Sistema de Classes.</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="animate-in fade-in slide-in-from-right duration-500">
            <h2 className="text-3xl font-black mb-6 uppercase tracking-tighter italic">REGISTRO DE <br/><span className="text-red-600">GUERRA</span></h2>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-neutral-500 uppercase mb-2 block tracking-widest">Nome do Atleta</label>
                <input 
                  type="text" 
                  className="w-full bg-neutral-900 border border-white/5 rounded-2xl p-5 font-bold focus:border-red-600 outline-none transition-colors"
                  placeholder="EX: VICTOR"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-neutral-500 uppercase mb-2 block tracking-widest">Peso Atual (kg)</label>
                  <input 
                    type="number" 
                    className="w-full bg-neutral-900 border border-white/5 rounded-2xl p-5 font-bold focus:border-red-600 outline-none transition-colors"
                    placeholder="80"
                    onChange={(e) => setFormData({...formData, weight: Number(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-neutral-500 uppercase mb-2 block tracking-widest">Meta Final (kg)</label>
                  <input 
                    type="number" 
                    className="w-full bg-neutral-900 border border-white/5 rounded-2xl p-5 font-bold focus:border-red-600 outline-none transition-colors"
                    placeholder="70"
                    onChange={(e) => setFormData({...formData, targetWeight: Number(e.target.value)})}
                  />
                </div>
              </div>
              <button 
                onClick={handleFinish}
                disabled={!formData.name || !formData.weight}
                className="w-full bg-red-600 disabled:opacity-50 text-white py-5 rounded-2xl font-black text-xl mt-8 shadow-xl shadow-red-900/30"
              >
                ESTOU PRONTO
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
