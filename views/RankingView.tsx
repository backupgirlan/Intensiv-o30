
import React from 'react';
import { UserProfile, UserClass, RankingUser } from '../types';
import { MOCK_RANKING_DATA } from '../constants';
import { Trophy, Zap, Crown, Award, Star, CheckCircle2 } from 'lucide-react';

interface RankingViewProps {
  user: UserProfile;
}

const RankingView: React.FC<RankingViewProps> = ({ user }) => {
  // Combine current user with mock data for the ranking
  const currentUserRanking: RankingUser = {
    id: 'current',
    name: `${user.name} (Você)`,
    class: user.class,
    streak: user.streak,
    completedDays: user.completedDays,
    elite: user.elite
  };

  const allRankings = [...MOCK_RANKING_DATA, currentUserRanking]
    .sort((a, b) => b.streak - a.streak || b.completedDays - a.completedDays);

  const getClassIcon = (uClass: UserClass) => {
    switch (uClass) {
      case UserClass.A: return <Crown size={14} />;
      case UserClass.B: return <Zap size={14} />;
      case UserClass.C: return <Star size={14} />;
      default: return <Award size={14} />;
    }
  };

  const getClassColor = (uClass: UserClass) => {
    switch (uClass) {
      case UserClass.A: return 'bg-yellow-500 text-black';
      case UserClass.B: return 'bg-blue-600 text-white';
      case UserClass.C: return 'bg-green-600 text-white';
      default: return 'bg-neutral-800 text-neutral-400';
    }
  };

  return (
    <div className="p-6 space-y-8 pb-24 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black italic uppercase tracking-tighter">RANKING <span className="text-red-600">GLOBAL</span></h2>
        <p className="text-neutral-500 text-sm mt-1">Apenas os mais disciplinados chegam ao topo.</p>
      </header>

      {/* Podium for Top 3 */}
      <section className="flex items-end justify-center gap-2 pt-10 pb-4">
        {/* 2nd Place */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-neutral-800 rounded-full border-2 border-neutral-400 flex items-center justify-center mb-2 overflow-hidden relative">
            <span className="text-xl font-black">2</span>
          </div>
          <div className="w-20 h-24 bg-neutral-900 rounded-t-2xl border-x border-t border-neutral-800 flex flex-col items-center justify-center p-2">
            <span className="text-[8px] font-black uppercase text-neutral-400 text-center line-clamp-1">{allRankings[1]?.name}</span>
            <span className="text-xs font-black text-white">{allRankings[1]?.streak}D</span>
          </div>
        </div>

        {/* 1st Place */}
        <div className="flex flex-col items-center">
          <Crown className="text-yellow-500 mb-2 animate-bounce" size={32} />
          <div className="w-20 h-20 bg-neutral-800 rounded-full border-4 border-yellow-500 flex items-center justify-center mb-2 overflow-hidden relative glow-gold">
            <span className="text-2xl font-black text-yellow-500">1</span>
          </div>
          <div className="w-24 h-32 bg-neutral-900 rounded-t-2xl border-x border-t border-yellow-500/20 flex flex-col items-center justify-center p-2">
            <span className="text-[10px] font-black uppercase text-yellow-500 text-center line-clamp-1">{allRankings[0]?.name}</span>
            <span className="text-sm font-black text-white">{allRankings[0]?.streak}D</span>
          </div>
        </div>

        {/* 3rd Place */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-neutral-800 rounded-full border-2 border-orange-700 flex items-center justify-center mb-2 overflow-hidden relative">
            <span className="text-xl font-black text-orange-700">3</span>
          </div>
          <div className="w-20 h-20 bg-neutral-900 rounded-t-2xl border-x border-t border-neutral-800 flex flex-col items-center justify-center p-2">
            <span className="text-[8px] font-black uppercase text-neutral-400 text-center line-clamp-1">{allRankings[2]?.name}</span>
            <span className="text-xs font-black text-white">{allRankings[2]?.streak}D</span>
          </div>
        </div>
      </section>

      {/* Full List */}
      <div className="bg-neutral-900 rounded-[2.5rem] border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 bg-neutral-900/50">
          <div className="grid grid-cols-12 gap-2 text-[10px] font-black uppercase text-neutral-500 tracking-widest px-2">
            <div className="col-span-1 text-center">#</div>
            <div className="col-span-7">Atleta</div>
            <div className="col-span-2 text-center">Streak</div>
            <div className="col-span-2 text-center">Dias</div>
          </div>
        </div>
        <div className="divide-y divide-white/5">
          {allRankings.map((u, index) => (
            <div 
              key={u.id} 
              className={`grid grid-cols-12 gap-2 p-4 items-center transition-colors ${u.id === 'current' ? 'bg-red-600/10' : ''}`}
            >
              <div className="col-span-1 text-center font-black text-xs text-neutral-600">
                {index + 1}
              </div>
              <div className="col-span-7 flex items-center gap-3">
                <div className={`w-8 h-8 flex items-center justify-center clip-hex shrink-0 ${getClassColor(u.class)}`}>
                  {getClassIcon(u.class)}
                </div>
                <div className="flex flex-col">
                  <span className={`text-xs font-black uppercase italic ${u.id === 'current' ? 'text-white' : 'text-neutral-200'}`}>
                    {u.name}
                  </span>
                  {u.elite && (
                    <span className="text-[8px] font-black text-yellow-500 uppercase tracking-tighter">Elite Suprema</span>
                  )}
                </div>
              </div>
              <div className="col-span-2 flex items-center justify-center gap-1">
                <Zap size={10} className="text-yellow-500 fill-yellow-500" />
                <span className="text-xs font-black">{u.streak}</span>
              </div>
              <div className="col-span-2 flex items-center justify-center gap-1">
                <CheckCircle2 size={10} className="text-red-600" />
                <span className="text-xs font-black">{u.completedDays}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-neutral-900 p-6 rounded-3xl border border-white/5 text-center">
        <p className="text-xs font-black text-neutral-500 uppercase italic tracking-tighter">
          "A competição contra os outros é boa, mas a competição contra a sua versão de ontem é <span className="text-red-600">OBRIGATÓRIA</span>."
        </p>
      </div>
    </div>
  );
};

export default RankingView;
