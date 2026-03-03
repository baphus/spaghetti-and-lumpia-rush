
"use client"

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Ingredient } from '@/lib/game-data';

interface IngredientTileProps {
  ingredient: Ingredient;
  onSelect: (id: string) => void;
  isDisabled: boolean;
  isSelectedForMobile: boolean;
}

export const IngredientTile: React.FC<IngredientTileProps> = ({
  ingredient,
  onSelect,
  isDisabled,
  isSelectedForMobile,
}) => {
  const handleDragStart = (e: React.DragEvent) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('ingredientId', ingredient.id);
  };

  return (
    /* Ingredient: {ingredient.name} (ID: {ingredient.id}) */
    <div
      draggable={!isDisabled}
      onDragStart={handleDragStart}
      onClick={() => !isDisabled && onSelect(ingredient.id)}
      className={cn(
        "group relative flex flex-col items-center p-2 transition-all duration-300 w-24 md:w-28",
        isDisabled ? "opacity-10 grayscale cursor-not-allowed scale-75" : "cursor-grab active:cursor-grabbing hover:scale-110 z-10",
        isSelectedForMobile && "scale-110 z-30 drop-shadow-[0_0_15px_rgba(224,133,156,0.6)]"
      )}
    >
      {/* Visual representation of the ingredient */}
      <div className="relative w-20 h-20 md:w-24 md:h-24 mb-1">
        <Image
          src={ingredient.img}
          alt={`Ingredient: ${ingredient.name}`}
          fill
          className="object-contain"
          data-ai-hint={ingredient.hint}
        />
      </div>

      {/* Ingredient name tag */}
      <span className={cn(
        "text-[10px] md:text-xs font-black text-center leading-tight uppercase tracking-widest px-2 py-1 rounded-full",
        "bg-black/5 text-slate-800 backdrop-blur-sm",
        isDisabled && "hidden"
      )}>
        {ingredient.name}
      </span>
      
      {!isDisabled && !isSelectedForMobile && (
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 rounded-full transition-opacity pointer-events-none" />
      )}
    </div>
  );
};
