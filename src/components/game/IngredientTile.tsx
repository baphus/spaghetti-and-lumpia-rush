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
    // Set the ID for the drop zone
    e.dataTransfer.setData('ingredientId', ingredient.id);
    // Improve drag visibility
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    /* Ingredient: {ingredient.name} (ID: {ingredient.id}) */
    <div
      draggable={!isDisabled}
      onDragStart={handleDragStart}
      onClick={() => !isDisabled && onSelect(ingredient.id)}
      className={cn(
        "group relative flex flex-col items-center p-4 transition-all duration-300 w-32 md:w-44 select-none",
        isDisabled ? "opacity-0 scale-50 pointer-events-none" : "cursor-grab active:cursor-grabbing hover:scale-110 z-10",
        isSelectedForMobile && "scale-110 z-30 drop-shadow-[0_0_30px_rgba(224,133,156,0.9)]"
      )}
    >
      <div className="relative w-28 h-28 md:w-40 md:h-40 pointer-events-none">
        <Image
          src={ingredient.img}
          alt={ingredient.name}
          fill
          draggable={false} // Disable default browser image drag to allow container drag
          className="object-contain"
          data-ai-hint={ingredient.hint}
          sizes="(max-width: 768px) 112px, 160px"
        />
      </div>
      
      {!isDisabled && !isSelectedForMobile && (
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 rounded-full transition-opacity pointer-events-none" />
      )}
    </div>
  );
};
