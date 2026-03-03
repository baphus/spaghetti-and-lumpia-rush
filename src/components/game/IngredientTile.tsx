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
        "group relative flex flex-col items-center p-2 bg-white rounded-xl shadow-md transition-all duration-300",
        isDisabled ? "opacity-30 grayscale cursor-not-allowed scale-95" : "cursor-grab active:cursor-grabbing hover:scale-105 hover:shadow-lg",
        isSelectedForMobile && "ring-4 ring-accent scale-105 shadow-xl"
      )}
    >
      <div className="relative w-20 h-20 mb-2 overflow-hidden rounded-lg">
        <Image
          src={ingredient.img}
          alt={ingredient.name}
          fill
          className="object-cover"
          data-ai-hint={ingredient.hint}
        />
      </div>
      <span className="text-xs font-semibold text-center leading-tight">
        {ingredient.name}
      </span>
      {!isDisabled && !isSelectedForMobile && (
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity" />
      )}
    </div>
  );
};
