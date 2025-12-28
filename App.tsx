
import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Calendar, 
  Timer, 
  Utensils, 
  Dumbbell, 
  TrendingUp, 
  Zap, 
  Settings,
  Lock,
  ChevronRight,
  CheckCircle2,
  Trophy,
  Users,
  AlertTriangle,
  X
} from 'lucide-react';
// Added AthleteRank to imports
import { PlanType, WorkoutLocation, UserProfile, UserClass, AthleteRank } from './types';
import { WATER_MOTIVATION_PHRASES } from './constants';
import DashboardView from './views/DashboardView';
import ChallengeView from './views/ChallengeView';
import FastingView from './views/FastingView';
import DietView from './views/DietView';
import WorkoutsView from './views/WorkoutsView';
import ProgressView from './views/ProgressView';
import MindsetView from './views/MindsetView';
import SettingsView from './views/SettingsView';
import Onboarding from './views/Onboarding';
import VictoryModal from './components/VictoryModal';
import RankingView from './views/RankingView';

type Tab = 'home' | 'challenge' | 'fasting' | 'diet' | 'workouts' | 'progress' | 'mindset' | 'settings' | 'ranking';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [showPaywall, setShowPaywall] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [showFailureModal, setShowFailureModal] = useState<{show: boolean; days: number}>({ show: false, days: 0 });
  const [victoryState, setVictoryState] = useState<{show: boolean; type: 'daily' | 'evolution'; newClass?: UserClass}>({
    show: false,
    type: 'daily'
  });

  // Notificações Inteligentes
  useEffect(() => {
    if (!user) return;

    const checkFastingNotifications = () => {
      if (Notification.permission !== 'granted' || !user.fastingConfig?.enabled) return;

      const [hours, minutes] = user.fastingConfig.startTime.split(':').map(Number);
      const now = new Date();
      let start = new Date(now);
      start.setHours(hours, minutes, 0, 0);
      if (start > now) start.setDate(start.getDate() - 1);

      const elapsedMs = now.getTime() - start.getTime();
      const elapsedHours = elapsedMs / (1000 * 3600);

      const lastNotifyKey = 'last_fast_notify';
      const lastNotify = localStorage.getItem(lastNotifyKey);
      const currentStatus = Math.floor(elapsedHours);

      if (lastNotify !== currentStatus.toString()) {
        if (currentStatus === 0) {
          new Notification('JEJUM INICIADO', { body: 'Tolerar o desconforto agora é vencer depois. Foco total.' });
        } else if (currentStatus === 8) {
          new Notification('METADE CONCLUÍDA', { body: 'Você passou da metade (8h). O corpo está trabalhando na limpeza.' });
        } else if (currentStatus === 14) {
          new Notification('AUTOFAGIA ATIVA', { body: 'Faltam 2 horas. Disciplina até o fim separa resultado de desculpa.' });
        } else if (currentStatus === 16) {
          new Notification('MISSÃO CUMPRIDA', { body: 'Jejum de 16h concluído. Coma com consciência.' });
        }
        localStorage.setItem(lastNotifyKey, currentStatus.toString());
      }
    };

    const interval = setInterval(checkFastingNotifications, 60000);
    return () => clearInterval(interval);
  }, [user]);

  useEffect(() => {
    if (!user || !user.waterMotivationEnabled) return;

    const notifyWater = () => {
      if (Notification.permission === 'granted') {
        const randomPhrase = WATER_MOTIVATION_PHRASES[Math.floor(Math.random() * WATER_MOTIVATION_PHRASES.length)];
        new Notification('HIDRATAÇÃO: INTENSIVÃO 30', {
          body: randomPhrase,
          icon: '/logo.png',
          badge: '/logo.png'
        });
      }
    };

    const TWO_HOURS = 2 * 60 * 60 * 1000;
    const intervalId = setInterval(notifyWater, TWO_HOURS);
    return () => clearInterval(intervalId);
  }, [user?.waterMotivationEnabled]);

  const checkDailyIntegrity = (profile: UserProfile): UserProfile => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    
    if (profile.lastCheckDate === todayStr) {
      return profile;
    }

    let updatedProfile = { ...profile };
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (profile.lastCompletedDate && profile.lastCompletedDate !== yesterdayStr && profile.lastCompletedDate !== todayStr) {
      const lastDate = new Date(profile.lastCompletedDate);
      const diffTime = Math.abs(now.getTime() - lastDate.getTime());
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays >= 1) {
        setShowFailureModal({ show: true, days: diffDays });
        updatedProfile = {
          ...updatedProfile,
          streak: 0,
          class: UserClass.D,
          failures: updatedProfile.failures + 1,
          weeklyPerfectDays: 0,
        };
      }
    }

    updatedProfile.tasksToday = { fasting: false, workout: false, diet: false };
    updatedProfile.dailyWaterIntake = 0;
    updatedProfile.lastCheckDate = todayStr;
    
    if (profile.lastCompletedDate !== yesterdayStr) {
        updatedProfile.fastingStartTime = null;
    }

    return updatedProfile;
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('intensivao_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      const updatedUser = checkDailyIntegrity(parsedUser);
      setUser(updatedUser);
      if (JSON.stringify(updatedUser) !== savedUser) {
        localStorage.setItem('intensivao_user', JSON.stringify(updatedUser));
      }
    }
  }, []);

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    localStorage.setItem('intensivao_user', JSON.stringify(updatedUser));
  };

  const handleOnboardingComplete = (profile: UserProfile) => {
    const nowStr = new Date().toISOString().split('T')[0];
    const fullProfile: UserProfile = {
      ...profile,
      class: UserClass.D,
      streak: 0,
      bestStreak: 0,
      failures: 0,
      elite: false,
      tasksToday: { fasting: false, workout: false, diet: false },
      lastCompletedDate: null,
      lastCheckDate: nowStr,
      weeklyPerfectDays: 0,
      completedDays: 0,
      fastingStartTime: null,
      fastingConfig: { startTime: '20:00', duration: 16, enabled: true },
      waterNotificationsEnabled: true,
      waterMotivationEnabled: false,
      waterTarget: 0, // Inicia sem meta para forçar escolha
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
    handleUpdateUser(fullProfile);
  };

  if (!user) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const isPremium = user.plan === PlanType.PREMIUM;

  const handleTabChange = (tab: Tab) => {
    if (!isPremium && ['progress', 'mindset', 'ranking'].includes(tab)) {
      setShowPaywall(true);
      return;
    }
    setActiveTab(tab);
    setIsMoreMenuOpen(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return (
        <DashboardView 
          user={user} 
          onUpdateUser={handleUpdateUser} 
          onShowVictory={(type, newClass) => setVictoryState({ show: true, type, newClass })}
          onTabChange={handleTabChange}
        />
      );
      case 'challenge': return <ChallengeView user={user} onUpdateUser={handleUpdateUser} />;
      case 'fasting': return <FastingView user={user} onUpdateUser={handleUpdateUser} />;
      case 'diet': return <DietView user={user} />;
      case 'workouts': return <WorkoutsView user={user} onUpdateUser={handleUpdateUser} />;
      case 'progress': return <ProgressView user={user} />;
      case 'ranking': return <RankingView user={user} />;
      case 'mindset': return <MindsetView />;
      case 'settings': return <SettingsView user={user} onUpdate={handleUpdateUser} />;
      default: return <DashboardView user={user} onUpdateUser={handleUpdateUser} onShowVictory={() => {}} onTabChange={handleTabChange} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-neutral-950 text-white overflow-hidden max-w-md mx-auto relative">
      <header className="px-6 py-4 flex justify-between items-center border-b border-white/10 shrink-0">
        <h1 className="text-xl font-black tracking-tighter uppercase italic text-white">
          Intensivão <span className="text-red-600">30</span>
        </h1>
        <div className="flex items-center gap-2">
          {isPremium ? (
            <span className="bg-yellow-500 text-black text-[10px] font-bold px-2 py-0.5 rounded uppercase">Premium</span>
          ) : (
            <button 
              onClick={() => setShowPaywall(true)}
              className="bg-white/10 text-[10px] font-bold px-2 py-0.5 rounded uppercase"
            >
              Upgrade
            </button>
          )}
          <div className="flex items-center gap-1 bg-white/5 rounded-full px-2 py-1">
            <Zap className={`w-3 h-3 ${user.streak > 0 ? 'text-yellow-400 fill-yellow-400' : 'text-neutral-600'}`} />
            <span className="text-xs font-bold">{user.streak}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-24 relative">
        {activeTab !== 'home' && (
          <div className="sticky top-0 left-0 right-0 z-[60] h-0 flex justify-end pointer-events-none p-4">
            <button 
              onClick={() => setActiveTab('home')}
              className="pointer-events-auto w-10 h-10 bg-neutral-900/90 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-red-600 shadow-2xl active:scale-90 transition-all"
              aria-label="Voltar para Início"
            >
              <X size={20} />
            </button>
          </div>
        )}
        {renderContent()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-black/80 backdrop-blur-lg border-t border-white/10 px-1 py-3 grid grid-cols-5 gap-0 z-40">
        <NavButton active={activeTab === 'home'} onClick={() => handleTabChange('home')} icon={<Home size={18} />} label="Início" />
        <NavButton active={activeTab === 'challenge'} onClick={() => handleTabChange('challenge')} icon={<Calendar size={18} />} label="30 Dias" />
        <NavButton active={activeTab === 'fasting'} onClick={() => handleTabChange('fasting')} icon={<Timer size={18} />} label="Jejum" />
        <NavButton active={activeTab === 'diet'} onClick={() => handleTabChange('diet')} icon={<Utensils size={18} />} label="Dieta" />
        
        <button 
          onClick={() => setIsMoreMenuOpen(true)}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${isMoreMenuOpen ? 'text-red-600' : 'text-neutral-500'}`}
        >
          <div className="flex gap-0.5 mb-0.5">
            <div className={`w-1 h-1 rounded-full ${isMoreMenuOpen ? 'bg-red-600' : 'bg-current'}`}></div>
            <div className={`w-1 h-1 rounded-full ${isMoreMenuOpen ? 'bg-red-600' : 'bg-current'}`}></div>
            <div className={`w-1 h-1 rounded-full ${isMoreMenuOpen ? 'bg-red-600' : 'bg-current'}`}></div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Mais</span>
        </button>
      </nav>

      {isMoreMenuOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0" onClick={() => setIsMoreMenuOpen(false)} />
          
          <div className="w-full bg-neutral-900 rounded-[2.5rem] p-8 border border-white/10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] relative z-10 animate-in slide-in-from-bottom duration-300">
            <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-8" />
            
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter">FERRAMENTAS <span className="text-red-600">ELITE</span></h2>
              <button onClick={() => setIsMoreMenuOpen(false)} className="p-2 bg-white/5 rounded-full text-neutral-500"><X size={20} /></button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <PopupItem active={activeTab === 'workouts'} onClick={() => handleTabChange('workouts')} icon={<Dumbbell size={24} />} label="Treinos" desc="Séries pesadas" />
              <PopupItem active={activeTab === 'progress'} onClick={() => handleTabChange('progress')} icon={<TrendingUp size={24} />} label="Progresso" desc="Sua evolução" />
              <PopupItem active={activeTab === 'ranking'} onClick={() => handleTabChange('ranking')} icon={<Users size={24} />} label="Ranking" desc="Topo global" />
              <PopupItem active={activeTab === 'mindset'} onClick={() => handleTabChange('mindset')} icon={<Zap size={24} />} label="Mente" desc="Blindagem" />
            </div>

            <button 
              onClick={() => handleTabChange('settings')}
              className={`w-full flex items-center justify-between p-5 rounded-2xl transition-all border ${activeTab === 'settings' ? 'bg-red-600 border-red-500 text-white' : 'bg-neutral-800 border-white/5 text-neutral-400'}`}
            >
              <div className="flex items-center gap-3">
                <Settings size={20} />
                <span className="font-black uppercase italic text-sm">Ajustes do Sistema</span>
              </div>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {showFailureModal.show && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-500">
          <div className="bg-neutral-900 border-2 border-red-600 rounded-[2.5rem] p-10 text-center shadow-2xl shadow-red-900/40">
            <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <AlertTriangle size={40} className="text-white" />
            </div>
            <h2 className="text-4xl font-black italic uppercase mb-4 tracking-tighter text-red-600">STREAK QUEBRADO</h2>
            <p className="text-white font-bold text-lg mb-2">VOCÊ FALHOU NO SILÊNCIO.</p>
            <p className="text-neutral-400 text-sm mb-8 leading-tight">
              Detectamos que você ficou {showFailureModal.days} dia(s) sem registro. Seu streak foi zerado e você voltou a ser <span className="text-white font-black uppercase">RECRUTA</span>. A elite não descansa e o Intensivão não perdoa.
            </p>
            <button 
              onClick={() => setShowFailureModal({ show: false, days: 0 })}
              className="w-full bg-red-600 text-white py-5 rounded-2xl font-black text-xl active:scale-95 shadow-xl shadow-red-900/30"
            >
              VOU RECOMEÇAR
            </button>
          </div>
        </div>
      )}

      {victoryState.show && (
        <VictoryModal 
          type={victoryState.type} 
          newClass={victoryState.newClass} 
          streak={user.streak} 
          onClose={() => setVictoryState({ ...victoryState, show: false })}
        />
      )}

      {showPaywall && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-neutral-900 w-full rounded-3xl p-8 border border-white/20 animate-in slide-in-from-bottom duration-300">
            <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6" />
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-2xl font-black text-center mb-2">MODO HARDCORE</h2>
            <p className="text-neutral-400 text-center mb-8">Libere o sistema de classes completo, Ranking Global e conquiste o status de Elite Suprema.</p>
            <button 
              onClick={() => {
                handleUpdateUser({...user, plan: PlanType.PREMIUM});
                setShowPaywall(false);
              }}
              className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl font-black text-lg"
            >
              ASSINAR AGORA - R$ 29,90
            </button>
            <button onClick={() => setShowPaywall(false)} className="w-full mt-4 text-neutral-500 text-sm font-bold uppercase">MAIS TARDE</button>
          </div>
        </div>
      )}
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${active ? 'text-red-600 bg-red-600/10' : 'text-neutral-500'}`}
  >
    {icon}
    <span className="text-[10px] mt-1 font-bold uppercase tracking-tighter">{label}</span>
  </button>
);

const PopupItem = ({ active, onClick, icon, label, desc }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-6 rounded-[2rem] border transition-all text-center ${active ? 'bg-red-600 border-red-500 text-white shadow-xl shadow-red-900/30' : 'bg-neutral-800 border-white/5 text-neutral-400 hover:border-red-600/50'}`}
  >
    <div className="mb-2">{icon}</div>
    <span className="text-xs font-black uppercase italic tracking-tight">{label}</span>
    <span className={`text-[8px] font-bold uppercase tracking-widest mt-1 opacity-60 ${active ? 'text-white' : ''}`}>{desc}</span>
  </button>
);

export default App;
