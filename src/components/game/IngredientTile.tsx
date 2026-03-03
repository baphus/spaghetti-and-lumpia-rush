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
        "group relative flex flex-col items-center p-2 transition-all duration-300 w-24 md:w-28 select-none",
        isDisabled ? "opacity-0 scale-50 pointer-events-none" : "cursor-grab active:cursor-grabbing hover:scale-110 z-10",
        isSelectedForMobile && "scale-110 z-30 drop-shadow-[0_0_20px_rgba(224,133,156,0.8)]"
      )}
    >
      <div className="relative w-20 h-20 md:w-24 md:h-24 pointer-events-none">
        <Image
          src={ingredient.img}
          alt={ingredient.name}
          fill
          draggable={false} // Disable default browser image drag to allow container drag
          className="object-contain"
          data-ai-hint={ingredient.hint}
        />
      </div>
      
      {!isDisabled && !isSelectedForMobile && (
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 rounded-full transition-opacity pointer-events-none" />
      )}
    </div>
  );
};
