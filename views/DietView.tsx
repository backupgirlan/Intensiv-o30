
import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { MOCK_CHALLENGE_DATA } from '../constants';
import { AlertTriangle, CheckCircle, CheckCircle2 } from 'lucide-react';

interface DietViewProps {
  user: UserProfile;
}

const DietView: React.FC<DietViewProps> = ({ user }) => {
  const currentDayData = MOCK_CHALLENGE_DATA[user.currentDay - 1];
  const [completedMeals, setCompletedMeals] = useState<string[]>([]);

  // Opcional: Persistir as refeições marcadas no localStorage para o dia atual
  useEffect(() => {
    const saved = localStorage.getItem(`diet_meals_day_${user.currentDay}`);
    if (saved) setCompletedMeals(JSON.parse(saved));
  }, [user.currentDay]);

  const toggleMeal = (mealType: string) => {
    const newList = completedMeals.includes(mealType) 
      ? completedMeals.filter(m => m !== mealType)
      : [...completedMeals, mealType];
    
    setCompletedMeals(newList);
    localStorage.setItem(`diet_meals_day_${user.currentDay}`, JSON.stringify(newList));
    
    if ('vibrate' in navigator) navigator.vibrate(40);
  };

  return (
    <div className="p-6 space-y-8 pb-24 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black italic uppercase tracking-tighter">COMIDA É <span className="text-red-600">COMBUSTÍVEL</span></h2>
        <p className="text-neutral-500 text-sm mt-1">Sua boca não é lixo. Coma para vencer.</p>
      </header>

      <section className="space-y-4">
        {currentDayData.diet.map((meal, idx) => {
          const isDone = completedMeals.includes(meal.type);
          return (
            <button 
              key={idx} 
              onClick={() => toggleMeal(meal.type)}
              className={`w-full text-left bg-neutral-900 rounded-3xl p-6 border transition-all relative overflow-hidden group ${isDone ? 'border-green-600/30' : 'border-white/5'}`}
            >
              <div className="absolute top-0 right-0 p-4">
                {isDone ? (
                  <CheckCircle2 className="text-green-500" size={24} />
                ) : (
                  <CheckCircle className="text-neutral-800 group-hover:text-red-600 transition-colors" size={24} />
                )}
              </div>
              
              <div className={isDone ? 'opacity-40 line-through' : ''}>
                <p className={`font-black text-[10px] uppercase tracking-widest mb-1 ${isDone ? 'text-neutral-600' : 'text-red-600'}`}>
                  {meal.type}
                </p>
                <h3 className="text-xl font-black italic mb-3">{meal.description}</h3>
                <ul className="space-y-2">
                  {meal.items.map((item, i) => (
                    <li key={i} className="text-neutral-400 text-sm flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${isDone ? 'bg-neutral-700' : 'bg-red-600'}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </button>
          );
        })}
      </section>

      <section className="bg-red-900/10 border border-red-900/30 p-6 rounded-3xl">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="text-red-600" />
          <h3 className="font-black text-xs uppercase tracking-widest">REGRAS DE OURO (SEM DESCULPA)</h3>
        </div>
        <ul className="space-y-3">
          <RuleItem text="Açúcar é veneno. Zero tolerância." />
          <RuleItem text="Álcool mata seus ganhos. Fique limpo." />
          <RuleItem text="Se vem em pacote, é lixo. Coma comida de verdade." />
          <RuleItem text="Fome é psicológica. Disciplina é fisiológica." />
        </ul>
      </section>
    </div>
  );
};

const RuleItem = ({ text }: { text: string }) => (
  <li className="flex items-start gap-3">
    <div className="mt-1.5 w-1 h-1 bg-red-600 rounded-full shrink-0" />
    <span className="text-sm font-bold text-neutral-400 leading-tight">{text}</span>
  </li>
);

export default DietView;
