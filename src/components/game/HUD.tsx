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
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b py-3 px-6 flex justify-between items-center">
      <div className="flex items-center gap-2 font-bold text-primary">
        <Timer className="w-6 h-6" />
        <span className="text-xl tabular-nums">{formatTime(timeLeft)}</span>
      </div>
      <div className="flex items-center gap-2 font-semibold text-accent">
        <ShoppingBasket className="w-6 h-6" />
        <span className="text-lg">{selectedCount}/5 Ingredients Selected</span>
      </div>
    </div>
  );
};
