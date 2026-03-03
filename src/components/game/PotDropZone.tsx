"use client"

import React, { useState, useEffect } from 'react';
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
  const [showSplash, setShowSplash] = useState(false);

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
    if (id) {
      onDrop(id);
      triggerSplash();
    }
  };

  const triggerSplash = () => {
    setShowSplash(true);
    setTimeout(() => setShowSplash(false), 600);
  };

  // Watch for count changes to trigger splash for mobile clicks too
  useEffect(() => {
    if (selectedCount > 0) {
      triggerSplash();
    }
  }, [selectedCount]);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDropEvent}
      className={cn(
        "relative w-64 h-64 md:w-96 md:h-96 rounded-full flex items-center justify-center transition-all duration-300",
        "bg-slate-800 border-[16px] border-slate-600 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]",
        isDraggingOver && "scale-105 border-primary shadow-primary/30",
        showSplash && "animate-bounce"
      )}
    >
      {/* Handles */}
      <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-10 h-20 bg-slate-600 rounded-l-xl z-0 shadow-inner" />
      <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-10 h-20 bg-slate-600 rounded-r-xl z-0 shadow-inner" />

      {/* Boiling liquid effect */}
      <div className="absolute inset-2 bg-blue-400/10 rounded-full overflow-hidden">
        <div className="absolute inset-0 flex flex-wrap justify-around p-8 opacity-40">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-4 h-4 md:w-8 md:h-8 bg-white/40 rounded-full blur-md",
                i % 2 === 0 ? "animate-boil-slow" : "animate-boil-fast"
              )}
              style={{ 
                animationDelay: `${i * 0.15}s`,
                top: `${Math.random() * 90}%`,
                left: `${Math.random() * 90}%`,
                position: 'absolute'
              }}
            />
          ))}
        </div>
      </div>

      {/* Splash Animation Ring */}
      {showSplash && (
        <div className="absolute inset-0 border-[20px] border-white/40 rounded-full animate-ping pointer-events-none z-20" />
      )}

      {/* Decorative inner rim */}
      <div className="absolute inset-0 border-[10px] border-black/30 rounded-full pointer-events-none" />

      {/* Center content */}
      <div className="z-10 text-white flex flex-col items-center">
        <div className={cn(
          "bg-white/5 p-6 rounded-full transition-all duration-300",
          isDraggingOver && "scale-125 bg-white/20",
          showSplash && "scale-150 rotate-12"
        )}>
          <Utensils className="w-10 h-10 md:w-16 md:h-16 opacity-80" />
        </div>
      </div>

      {/* Steam effect */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-40 opacity-15 bg-gradient-to-t from-white to-transparent blur-3xl pointer-events-none animate-pulse" />
    </div>
  );
};
