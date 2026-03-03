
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
    <div
      draggable={!isDisabled}
      onDragStart={handleDragStart}
      onClick={() => !isDisabled && onSelect(ingredient.id)}
      className={cn(
        "group relative flex flex-col items-center p-2 bg-white rounded-2xl shadow-xl transition-all duration-300 w-24 md:w-28",
        isDisabled ? "opacity-20 grayscale cursor-not-allowed scale-75" : "cursor-grab active:cursor-grabbing hover:scale-110 hover:shadow-2xl z-10",
        isSelectedForMobile && "ring-4 ring-accent scale-110 shadow-accent/30 shadow-2xl z-30"
      )}
    >
      <div className="relative w-16 h-16 md:w-20 md:h-20 mb-1 overflow-hidden rounded-xl bg-slate-50">
        <Image
          src={ingredient.img}
          alt={ingredient.name}
          fill
          className="object-cover"
          data-ai-hint={ingredient.hint}
        />
      </div>
      <span className="text-[10px] md:text-xs font-bold text-center leading-tight uppercase tracking-tight text-slate-700 px-1 truncate w-full">
        {ingredient.name}
      </span>
      {!isDisabled && !isSelectedForMobile && (
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity pointer-events-none" />
      )}
    </div>
  );
};
