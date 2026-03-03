
import React from 'react';
import { Utensils } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PotDropZoneProps {
  onDrop: (id: string) => void;
  isDraggingOver: boolean;
  setIsDraggingOver: (val: boolean) => void;
  selectedCount: number;
}

export const PotDropZone: React.FC<PotDropZoneProps> = ({
  onDrop,
  isDraggingOver,
  setIsDraggingOver,
  selectedCount,
}) => {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDropEvent = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const id = e.dataTransfer.getData('ingredientId');
    if (id) onDrop(id);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDropEvent}
      onClick={() => selectedCount < 5 && onDrop('')}
      className={cn(
        "relative w-56 h-56 md:w-80 md:h-80 rounded-full flex items-center justify-center transition-all duration-500",
        "bg-slate-800 border-[14px] border-slate-600 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden",
        isDraggingOver && "scale-110 border-primary shadow-primary/40",
      )}
    >
      {/* Handles */}
      <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-8 h-16 bg-slate-600 rounded-l-lg z-0" />
      <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-8 h-16 bg-slate-600 rounded-r-lg z-0" />

      {/* Boiling liquid effect */}
      <div className="absolute inset-2 bg-blue-500/20 rounded-full overflow-hidden">
        <div className="absolute inset-0 flex flex-wrap justify-around p-8 opacity-40">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-4 h-4 md:w-8 md:h-8 bg-white/50 rounded-full blur-sm",
                i % 2 === 0 ? "animate-boil-slow" : "animate-boil-fast"
              )}
              style={{ 
                animationDelay: `${i * 0.2}s`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                position: 'absolute'
              }}
            />
          ))}
        </div>
      </div>

      {/* Decorative inner rim */}
      <div className="absolute inset-0 border-[8px] border-black/20 rounded-full pointer-events-none" />

      {/* Center content */}
      <div className="z-10 text-white flex flex-col items-center">
        <div className={cn(
          "bg-white/10 p-4 rounded-full transition-transform",
          isDraggingOver && "animate-bounce scale-125"
        )}>
          <Utensils className="w-8 h-8 md:w-12 md:h-12" />
        </div>
        <span className="text-[10px] md:text-sm font-black uppercase tracking-widest mt-2 text-slate-300">
          {selectedCount < 5 ? "Toss it in!" : "Boiling..."}
        </span>
      </div>

      {/* Steam effect */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-32 opacity-10 bg-gradient-to-t from-white to-transparent blur-2xl pointer-events-none animate-pulse" />
    </div>
  );
};
