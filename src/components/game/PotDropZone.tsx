
"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Utensils } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface PotDropZoneProps {
  onDrop: (id: string) => void;
  isDraggingOver: boolean;
  setIsDraggingOver: (val: boolean) => void;
  selectedCount: number;
  gameType: 'SPAGHETTI' | 'LUMPIA';
}

export const PotDropZone: React.FC<PotDropZoneProps> = ({
  onDrop,
  isDraggingOver,
  setIsDraggingOver,
  selectedCount,
  gameType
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

  useEffect(() => {
    if (selectedCount > 0) {
      triggerSplash();
    }
  }, [selectedCount]);

  const wrapperImg = PlaceHolderImages.find(img => img.id === 'lumpia-wrapper')?.imageUrl || '';

  if (gameType === 'LUMPIA') {
    return (
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDropEvent}
        className={cn(
          "relative w-72 h-72 md:w-[450px] md:h-[450px] transition-all duration-300 flex items-center justify-center",
          isDraggingOver && "scale-105"
        )}
      >
        <div className={cn(
          "relative w-full h-full transition-transform duration-300",
          showSplash && "scale-110"
        )}>
          <Image
            src={wrapperImg}
            alt="Lumpia Wrapper"
            fill
            className="object-contain drop-shadow-lg opacity-90"
            data-ai-hint="lumpia wrapper"
          />
        </div>
        
        {showSplash && (
          <div className="absolute inset-0 border-8 border-white/40 rounded-full animate-ping pointer-events-none z-20" />
        )}
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Utensils className={cn(
            "w-12 h-12 md:w-20 md:h-20 text-slate-400 opacity-20 transition-all",
            isDraggingOver && "scale-125 opacity-40",
            showSplash && "rotate-12 opacity-50"
          )} />
        </div>
      </div>
    );
  }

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
      <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-10 h-20 bg-slate-600 rounded-l-xl z-0 shadow-inner" />
      <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-10 h-20 bg-slate-600 rounded-r-xl z-0 shadow-inner" />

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

      {showSplash && (
        <div className="absolute inset-0 border-[20px] border-white/40 rounded-full animate-ping pointer-events-none z-20" />
      )}

      <div className="absolute inset-0 border-[10px] border-black/30 rounded-full pointer-events-none" />

      <div className="z-10 text-white flex flex-col items-center">
        <div className={cn(
          "bg-white/5 p-6 rounded-full transition-all duration-300",
          isDraggingOver && "scale-125 bg-white/20",
          showSplash && "scale-150 rotate-12"
        )}>
          <Utensils className="w-10 h-10 md:w-16 md:h-16 opacity-80" />
        </div>
      </div>

      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-40 opacity-15 bg-gradient-to-t from-white to-transparent blur-3xl pointer-events-none animate-pulse" />
    </div>
  );
};
