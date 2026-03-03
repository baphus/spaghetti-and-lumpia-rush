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
        title: "Perfect!",
        description: "You used all the correct ingredients for a delicious spaghetti!",
        image: PlaceHolderImages.find(img => img.id === 'victory-spaghetti')?.imageUrl || '',
        icon: Trophy,
        bgColor: "bg-green-50/95",
        textColor: "text-green-800",
        hint: "delicious spaghetti"
      }
    : {
        title: "Oh no!",
        description: "The spaghetti is ruined because some ingredients were incorrect or missing.",
        image: PlaceHolderImages.find(img => img.id === 'defeat-spaghetti')?.imageUrl || '',
        icon: Frown,
        bgColor: "bg-red-50/95",
        textColor: "text-red-800",
        hint: "ruined food"
      };

  const Icon = resultData.icon;

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 backdrop-blur-sm ${resultData.bgColor}`}>
      <div className="max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="flex justify-center">
          <div className={`p-4 rounded-full ${isVictory ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
            <Icon size={64} />
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className={`text-4xl font-black ${resultData.textColor}`}>
            {resultData.title}
          </h2>
          <p className="text-lg font-medium text-slate-600">
            {resultData.description}
          </p>
        </div>

        <div className="relative aspect-video w-full flex items-center justify-center">
          <Image
            src={resultData.image}
            alt="Result"
            fill
            className="object-contain"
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
