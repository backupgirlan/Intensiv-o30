
import React, { useState, useRef } from 'react';
import { X, Volume2, VolumeX, Info, Play, Pause, Repeat } from 'lucide-react';
import { WorkoutAction } from '../types';

interface ExerciseVideoModalProps {
  exercise: WorkoutAction;
  onClose: () => void;
}

const ExerciseVideoModal: React.FC<ExerciseVideoModalProps> = ({ exercise, onClose }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="relative w-full max-w-sm bg-neutral-900 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col h-[80vh]">
        
        {/* Header do Modal */}
        <div className="absolute top-0 left-0 right-0 p-6 z-20 flex justify-between items-start pointer-events-none">
          <div className="bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/5 pointer-events-auto">
            <h3 className="text-xl font-black uppercase italic tracking-tighter leading-none">{exercise.name}</h3>
            <p className="text-[10px] font-black text-red-600 uppercase tracking-widest mt-1">Execução Técnica</p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white pointer-events-auto active:scale-90 transition-transform"
          >
            <X size={20} />
          </button>
        </div>

        {/* Player de Vídeo */}
        <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden">
          <video
            ref={videoRef}
            src={exercise.videoUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover"
            onClick={togglePlay}
          />
          
          {/* Controles sobrepostos */}
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-20">
            <div className="flex gap-2">
              <button 
                onClick={togglePlay}
                className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-lg active:scale-95"
              >
                {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
              </button>
              <button 
                onClick={toggleMute}
                className="w-12 h-12 bg-black/40 backdrop-blur-md text-white border border-white/10 rounded-full flex items-center justify-center shadow-lg active:scale-95"
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </div>
            
            <div className="bg-red-600/90 text-white px-4 py-2 rounded-full font-black text-xs uppercase tracking-tighter flex items-center gap-2">
              <Repeat size={14} className="animate-spin-slow" />
              Auto-Loop
            </div>
          </div>
        </div>

        {/* Info Area (Bottom Sheet style) */}
        <div className="bg-neutral-900 p-8 border-t border-white/5 space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 bg-white/5 rounded-2xl p-4 border border-white/5">
              <span className="text-[10px] font-black text-neutral-500 uppercase block mb-1">Carga</span>
              <span className="text-lg font-black italic">{exercise.sets} Séries</span>
            </div>
            <div className="flex-1 bg-white/5 rounded-2xl p-4 border border-white/5">
              <span className="text-[10px] font-black text-neutral-500 uppercase block mb-1">Repetições</span>
              <span className="text-lg font-black italic">{exercise.reps}</span>
            </div>
          </div>

          <div className="bg-red-600/10 border-l-4 border-red-600 p-4 rounded-r-2xl space-y-2">
            <div className="flex items-center gap-2 text-red-600">
              <Info size={16} />
              <h4 className="text-[10px] font-black uppercase tracking-widest">Dica do Treinador</h4>
            </div>
            <p className="text-sm font-semibold italic text-neutral-300 leading-tight">
              "{exercise.tips || "Foque na contração muscular e mantenha a postura impecável."}"
            </p>
          </div>

          <button 
            onClick={onClose}
            className="w-full bg-white text-black py-4 rounded-2xl font-black text-lg active:scale-95 transition-all shadow-xl"
          >
            ENTENDI, VAMOS LÁ
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExerciseVideoModal;
