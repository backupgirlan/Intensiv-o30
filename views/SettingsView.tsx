
import React from 'react';
import { UserProfile, PlanType } from '../types';
import { LogOut, User, Bell, Moon, FileText, ChevronRight, Droplet, BellRing, Sparkles } from 'lucide-react';

interface SettingsViewProps {
  user: UserProfile;
  onUpdate: (user: UserProfile) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ user, onUpdate }) => {
  const handleLogout = () => {
    localStorage.removeItem('intensivao_user');
    window.location.reload();
  };

  const toggleWaterNotifications = () => {
    const updatedUser = { ...user, waterNotificationsEnabled: !user.waterNotificationsEnabled };
    onUpdate(updatedUser);
  };

  const toggleWaterMotivation = async () => {
    if (!user.waterMotivationEnabled) {
      // Solicita permissão se estiver tentando ligar
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        alert('Você precisa permitir as notificações no seu navegador para ativar esta função!');
        return;
      }
    }
    
    const updatedUser = { ...user, waterMotivationEnabled: !user.waterMotivationEnabled };
    onUpdate(updatedUser);
  };

  return (
    <div className="p-6 space-y-8 pb-24">
      <header className="flex items-center gap-4">
        <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center border-2 border-red-600 p-1">
          <div className="w-full h-full bg-neutral-800 rounded-full flex items-center justify-center">
            <User size={32} className="text-red-600" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-black uppercase italic tracking-tighter">{user.name}</h2>
          <p className="text-neutral-500 text-xs font-bold uppercase tracking-wider">{user.plan === PlanType.PREMIUM ? 'Premium Member' : 'Free Account'}</p>
        </div>
      </header>

      <div className="space-y-2">
        <h3 className="text-[10px] font-black uppercase text-neutral-500 tracking-widest px-2">Alertas e Hidratação</h3>
        <div className="bg-neutral-900 rounded-3xl border border-white/5 divide-y divide-white/5 overflow-hidden">
          {/* Lembrete Básico */}
          <div className="flex items-center justify-between p-5">
            <div className="flex items-center gap-3">
              <Droplet size={18} className="text-blue-500" />
              <div className="text-left">
                <p className="font-semibold text-sm">Lembretes de Água</p>
                <p className="text-[10px] text-neutral-500 uppercase tracking-tighter">Frequência Padrão</p>
              </div>
            </div>
            <button 
              onClick={toggleWaterNotifications}
              className={`w-12 h-6 rounded-full transition-colors relative ${user.waterNotificationsEnabled ? 'bg-red-600' : 'bg-neutral-800'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${user.waterNotificationsEnabled ? 'right-1' : 'left-1'}`} />
            </button>
          </div>

          {/* Notificação Motivacional - NOVA FUNÇÃO */}
          <div className="flex items-center justify-between p-5 bg-red-600/5">
            <div className="flex items-center gap-3">
              <Sparkles size={18} className="text-yellow-500" />
              <div className="text-left">
                <p className="font-semibold text-sm">Motivação de Guerra</p>
                <p className="text-[10px] text-neutral-500 uppercase tracking-tighter">Alertas a cada 2 horas</p>
              </div>
            </div>
            <button 
              onClick={toggleWaterMotivation}
              className={`w-12 h-6 rounded-full transition-colors relative ${user.waterMotivationEnabled ? 'bg-red-600' : 'bg-neutral-800'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${user.waterMotivationEnabled ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
          
          <SettingsItem icon={<BellRing size={18} />} label="Notificações de Jejum" />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-[10px] font-black uppercase text-neutral-500 tracking-widest px-2">Configurações do App</h3>
        <div className="bg-neutral-900 rounded-3xl border border-white/5 divide-y divide-white/5">
          <SettingsItem icon={<User size={18} />} label="Dados Antropométricos" />
          <SettingsItem icon={<Moon size={18} />} label="Tema e Aparência" />
          <SettingsItem icon={<FileText size={18} />} label="Termos e Condições" />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-[10px] font-black uppercase text-neutral-500 tracking-widest px-2">Ações</h3>
        <div className="bg-neutral-900 rounded-3xl border border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-between p-5 text-red-500 font-bold"
          >
            <div className="flex items-center gap-3">
              <LogOut size={18} />
              <span>Sair da Conta</span>
            </div>
            <ChevronRight size={18} className="text-neutral-700" />
          </button>
        </div>
      </div>

      <div className="text-center pt-8">
        <p className="text-[10px] font-bold text-neutral-700 uppercase">Versão 1.2.0 (Motivational Update)</p>
        <p className="text-[10px] text-neutral-800 mt-1 uppercase">Desenvolvido para vencedores.</p>
      </div>
    </div>
  );
};

const SettingsItem = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <button className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors text-left">
    <div className="flex items-center gap-3">
      <div className="text-neutral-400">{icon}</div>
      <span className="font-semibold text-sm">{label}</span>
    </div>
    <ChevronRight size={18} className="text-neutral-700" />
  </button>
);

export default SettingsView;
