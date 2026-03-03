import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { RefreshCcw, Home, Trophy, Frown } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ResultScreenProps {
  isVictory: boolean;
  onReset: () => void;
  onReturnMenu: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  isVictory,
  onReset,
  onReturnMenu,
}) => {
  const resultData = isVictory 
    ? {
        title: "Perfect! Delicious Spaghetti!",
        // Reference for developer: Update 'victory-spaghetti' in src/lib/placeholder-images.json
        image: PlaceHolderImages.find(img => img.id === 'victory-spaghetti')?.imageUrl || '',
        icon: Trophy,
        bgColor: "bg-green-50/95",
        textColor: "text-green-800",
        hint: "delicious spaghetti"
      }
    : {
        title: "Oh no! The spaghetti is ruined!",
        // Reference for developer: Update 'defeat-spaghetti' in src/lib/placeholder-images.json
        image: PlaceHolderImages.find(img => img.id === 'defeat-spaghetti')?.imageUrl || '',
        icon: Frown,
        bgColor: "bg-red-50/95",
        textColor: "text-red-800",
        hint: "ruined food"
      };

  const Icon = resultData.icon;

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 backdrop-blur-sm ${resultData.bgColor}`}>
      <div className="max-w-md w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="flex justify-center">
          <div className={`p-4 rounded-full ${isVictory ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
            <Icon size={64} />
          </div>
        </div>
        
        <h2 className={`text-3xl md:text-4xl font-bold ${resultData.textColor}`}>
          {resultData.title}
        </h2>

        {/* Transparent Image Container: No background, no border, no shadow */}
        <div className="relative aspect-video w-full flex items-center justify-center">
          <Image
            src={resultData.image}
            alt="Result"
            fill
            className="object-contain" // Ensures transparent image isn't cropped
            data-ai-hint={resultData.hint}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button 
            onClick={onReset} 
            className="h-14 text-lg font-bold gap-2 bg-primary hover:bg-primary/90 transition-transform hover:scale-105 active:scale-95"
          >
            <RefreshCcw className="w-5 h-5" />
            Play Again
          </Button>
          <Button 
            onClick={onReturnMenu} 
            variant="outline" 
            className="h-14 text-lg font-bold gap-2 border-2 hover:bg-white transition-transform hover:scale-105 active:scale-95"
          >
            <Home className="w-5 h-5" />
            Return to Menu
          </Button>
        </div>
      </div>
    </div>
  );
};
