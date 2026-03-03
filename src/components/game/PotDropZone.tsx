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
        "relative w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center transition-all duration-500",
        "bg-slate-700 border-[12px] border-slate-500 shadow-2xl overflow-hidden",
        isDraggingOver && "scale-110 border-primary shadow-primary/30",
      )}
    >
      {/* Boiling liquid effect */}
      <div className="absolute inset-2 bg-blue-400/20 rounded-full overflow-hidden">
        <div className="absolute inset-0 flex flex-wrap justify-around p-8 opacity-40">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-6 h-6 md:w-8 md:h-8 bg-white/40 rounded-full blur-sm",
                i % 2 === 0 ? "animate-boil-slow" : "animate-boil-fast"
              )}
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </div>
      </div>

      {/* Decorative inner rim */}
      <div className="absolute inset-0 border-[6px] border-black/10 rounded-full pointer-events-none" />

      {/* Center content */}
      <div className="z-10 text-white flex flex-col items-center">
        <Utensils className={cn("w-12 h-12 md:w-16 md:h-16 mb-2", isDraggingOver && "animate-bounce text-primary")} />
        <span className="text-sm font-bold uppercase tracking-widest opacity-80">Drop Zone</span>
      </div>

      {/* Steam effect */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-20 opacity-20 bg-gradient-to-t from-white to-transparent blur-xl pointer-events-none" />
    </div>
  );
};
