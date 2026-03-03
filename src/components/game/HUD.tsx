import React from 'react';
import { Timer, ShoppingBasket } from 'lucide-react';

interface HUDProps {
  timeLeft: number;
  selectedCount: number;
}

export const HUD: React.FC<HUDProps> = ({ timeLeft, selectedCount }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Timer - Top Left */}
      <div className="absolute top-6 left-6 z-10 flex flex-col items-start">
        <div className="flex items-center gap-2 px-4 py-2 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/50 shadow-sm">
          <Timer className="w-5 h-5 text-primary" />
          <span className="text-2xl font-black tabular-nums text-slate-800">{formatTime(timeLeft)}</span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-2 mt-1">Time Remaining</span>
      </div>

      {/* Counter - Top Right */}
      <div className="absolute top-6 right-6 z-10 flex flex-col items-end">
        <div className="flex items-center gap-2 px-4 py-2 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/50 shadow-sm">
          <span className="text-2xl font-black text-slate-800">{selectedCount}/5</span>
          <ShoppingBasket className="w-5 h-5 text-accent" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mr-2 mt-1">Ingredients Added</span>
      </div>
    </>
  );
};
