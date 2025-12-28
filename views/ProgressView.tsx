
import React from 'react';
import { UserProfile, UserClass, AthleteRank } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Camera, Scale, Target, Trophy, Award, Zap, ShieldCheck, Crown, Star, ShieldAlert, Footprints, Timer, Ruler, CheckCircle2 } from 'lucide-react';
import { ATHLETE_RANK_CONFIG } from '../constants';

interface ProgressViewProps {
  user: UserProfile;
}

const ProgressView: React.FC<ProgressViewProps> = ({ user }) => {
  const data = [
    { day: 1, weight: user.weight },
    { day: 10, weight: user.weight - 2.5 },
    { day: 20, weight: user.weight - 4.1 },
    { day: 30, weight: user.targetWeight },
  ];

  const classInfo = {
    [UserClass.D]: { color: 'text-neutral-500', glow: '', bg: 'bg-neutral-800', icon: <Award size={40} />, label: 'Recruta da Disciplina', next: 7 },
    [UserClass.C]: { color: 'text-green-500', glow: 'glow-green', bg: 'bg-green-600', icon: <Star size={40} />, label: 'Soldado Constante', next: 14 },
    [UserClass.B]: { color: 'text-blue-500', glow: 'glow-blue', bg: 'bg-blue-600', icon: <Zap size={40} />, label: 'Guerreiro Imparável', next: 30 },
    [UserClass.A]: { color: 'text-yellow-500', glow: 'glow-gold', bg: 'bg-yellow-500', icon: <Crown size={40} />, label: 'Elite da Disciplina', next: 30 }
  };

  const activeInfo = classInfo[user.class];
  const daysLeft = Math.max(0, activeInfo.next - user.streak);

  // Athlete Rank Progress Logic
  const athleteRank = user.cardioStats?.athleteRank || AthleteRank.RECRUTA;
  const totalKm = user.cardioStats?.totalKm || 0;
  const unlockedMilestones = user.cardioStats?.unlockedMilestones || [];

  const rankThresholds = [
    { rank: AthleteRank.INICIANTE, km: 10 },
    { rank: AthleteRank.BRONZE, km: 20 },
    { rank: AthleteRank.PRATA, km: 30 },
    { rank: AthleteRank.OURO, km: 40 },
    { rank: AthleteRank.LENDARIO, km: 50 },
  ];

  const nextGoal = rankThresholds.find(t => t.km > totalKm) || rankThresholds[rankThresholds.length - 1];
  const kmToNextGoal = Math.max(0, parseFloat((nextGoal.km - totalKm).toFixed(1)));
  const athleteProgress = Math.min((totalKm / nextGoal.km) * 100, 100);

  return (
    <div className="p-6 space-y-8 pb-24 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black italic uppercase tracking-tighter">HIERARQUIA DE <span className="text-red-600">PODER</span></h2>
        <p className="text-neutral-500 text-sm mt-1">Seu histórico é sua prova de guerra.</p>
      </header>

      {/* Seção de Badge Hexagonal */}
      <section className="bg-neutral-900 rounded-[3rem] p-10 border border-white/5 relative overflow-hidden flex flex-col items-center shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <ShieldCheck size={180} />
        </div>
        
        <div className={`w-36 h-36 flex items-center justify-center clip-hex ${activeInfo.bg} ${activeInfo.glow} relative z-10 mb-6 transition-all duration-1000 animate-shimmer shadow-2xl`}>
          <div className="text-white drop-shadow-md">
            {activeInfo.icon}
          </div>
        </div>

        <h3 className={`text-4xl font-black italic uppercase mb-1 ${activeInfo.color}`}>
          CLASSE {user.class}
        </h3>
        <p className="text-neutral-500 font-bold uppercase tracking-[0.2em] text-[10px] mb-8">
          {activeInfo.label}
        </p>

        <div className="w-full space-y-4">
          <div className="flex justify-between items-end">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase text-neutral-600">Streak Atual</span>
              <span className="text-2xl font-black italic">{user.streak} DIAS</span>
            </div>
            {user.class !== UserClass.A && (
              <div className="text-right">
                <span className="text-[10px] font-black uppercase text-neutral-600">Faltam</span>
                <span className="block text-sm font-black text-red-600">{daysLeft} DIAS</span>
              </div>
            )}
          </div>
          <div className="w-full h-3 bg-neutral-800 rounded-full overflow-hidden p-0.5">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${user.class === UserClass.A ? 'bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]' : 'bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)]'}`}
              style={{ width: `${Math.min((user.streak / activeInfo.next) * 100, 100)}%` }}
            />
          </div>
        </div>
      </section>

      {/* SEÇÃO RANK ATLETA (CARDIO) */}
      <section className="bg-neutral-900 p-8 rounded-[2.5rem] border border-green-600/10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12 group-hover:rotate-0 transition-transform duration-700">
          <Footprints size={120} className="text-green-500" />
        </div>

        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-green-600 rounded-xl text-black">
            <Trophy size={18} fill="currentColor" />
          </div>
          <h3 className="text-xs font-black text-neutral-500 uppercase tracking-widest">Rank Atleta (Cardio)</h3>
        </div>

        <div className="flex flex-col gap-6 relative z-10 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-neutral-500 text-[10px] font-black uppercase tracking-widest mb-1">Status Atual</p>
              <h4 className="text-3xl font-black italic uppercase tracking-tighter text-white leading-none">
                {ATHLETE_RANK_CONFIG[athleteRank].name}
              </h4>
            </div>
            <div className="text-right">
              <p className="text-neutral-500 text-[10px] font-black uppercase tracking-widest mb-1">Acumulado</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black italic text-green-500">{totalKm}</span>
                <span className="text-neutral-500 text-xs font-black uppercase tracking-tighter">KM</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end text-[10px] font-black uppercase tracking-widest">
              <span className="text-neutral-500">Próxima Etapa: {nextGoal.km} KM</span>
              <span className="text-green-500">Faltam {kmToNextGoal} KM</span>
            </div>
            <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all duration-1000"
                style={{ width: `${athleteProgress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Histórico de Etapas */}
        <div className="grid grid-cols-5 gap-2 relative z-10">
          {rankThresholds.map((t) => {
            const isUnlocked = unlockedMilestones.includes(t.km);
            return (
              <div 
                key={t.km}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${isUnlocked ? 'bg-green-600/10 border-green-600' : 'bg-neutral-800/50 border-white/5 opacity-30'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isUnlocked ? 'text-green-500' : 'text-neutral-600'}`}>
                  {isUnlocked ? <CheckCircle2 size={16} /> : <Ruler size={14} />}
                </div>
                <span className="text-[8px] font-black uppercase">{t.km}KM</span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-neutral-900 p-6 rounded-3xl border border-white/5 flex flex-col justify-between">
          <ShieldAlert className="text-red-600 mb-2" size={24} />
          <div>
            <p className="text-xs font-bold text-neutral-500 uppercase">Falhas Totais</p>
            <p className="text-2xl font-black italic text-red-500">{user.failures || 0}</p>
          </div>
        </div>
        <div className="bg-neutral-900 p-6 rounded-3xl border border-white/5 flex flex-col justify-between">
          <Trophy className="text-yellow-500 mb-2" size={24} />
          <div>
            <p className="text-xs font-bold text-neutral-500 uppercase">Melhor Streak</p>
            <p className="text-2xl font-black italic text-white">{user.bestStreak || 0}D</p>
          </div>
        </div>
      </div>

      <section className="bg-neutral-900 p-6 rounded-3xl border border-white/5">
        <h3 className="text-xs font-black uppercase text-neutral-500 mb-6 px-2">Evolução do Peso</h3>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="day" hide />
              <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
              <Tooltip contentStyle={{ backgroundColor: '#000', border: 'none', borderRadius: '8px' }} labelStyle={{ display: 'none' }} />
              <Line type="monotone" dataKey="weight" stroke="#dc2626" strokeWidth={4} dot={{ fill: '#dc2626', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};

export default ProgressView;
