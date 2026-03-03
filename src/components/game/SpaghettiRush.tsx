
"use client"

import React, { useState, useEffect, useCallback } from 'react';
import { HUD } from './HUD';
import { IngredientTile } from './IngredientTile';
import { PotDropZone } from './PotDropZone';
import { ResultScreen } from './ResultScreen';
import { SPAGHETTI_INGREDIENTS, LUMPIA_INGREDIENTS, Ingredient } from '@/lib/game-data';
import { Button } from '@/components/ui/button';
import { Play, ChefHat, Pizza } from 'lucide-react';

type GameState = 'START' | 'PLAYING' | 'VICTORY' | 'DEFEAT';
type GameType = 'SPAGHETTI' | 'LUMPIA';

export default function SpaghettiRush() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [gameType, setGameType] = useState<GameType>('SPAGHETTI');
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [shuffledIngredients, setShuffledIngredients] = useState<Ingredient[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [mobileSelectedId, setMobileSelectedId] = useState<string | null>(null);
  const [radius, setRadius] = useState(300);

  /**
   * Shuffles ingredients every time a game session starts
   */
  const shuffleArray = (array: Ingredient[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const startGame = (type: GameType) => {
    const ingredients = type === 'SPAGHETTI' ? SPAGHETTI_INGREDIENTS : LUMPIA_INGREDIENTS;
    setGameType(type);
    setShuffledIngredients(shuffleArray(ingredients));
    setGameState('PLAYING');
    setTimeLeft(60);
    setSelectedIngredients([]);
    setMobileSelectedId(null);
  };

  const returnToMenu = () => {
    setGameState('START');
    setSelectedIngredients([]);
    setTimeLeft(60);
    setMobileSelectedId(null);
  };

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const minDim = Math.min(width, height);
      
      // Responsive radius for the ingredient circle
      if (width < 640) {
        setRadius(Math.max(160, minDim * 0.42));
      } else {
        setRadius(Math.max(300, minDim * 0.35));
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const evaluateGame = useCallback((finalIngredients: string[]) => {
    const activeIngredients = gameType === 'SPAGHETTI' ? SPAGHETTI_INGREDIENTS : LUMPIA_INGREDIENTS;
    
    // Player MUST select 5 items
    if (finalIngredients.length < 5) {
      setGameState('DEFEAT');
      return;
    }

    // Victory condition: All selected items must be from the "isCorrect" pool.
    // This allows games where there are more than 5 correct options (like Lumpia now).
    const allCorrect = finalIngredients.every(id => {
      const ingredient = activeIngredients.find(i => i.id === id);
      return ingredient?.isCorrect === true;
    });

    // For Spaghetti, ensure they didn't miss anything (since it has exactly 5 correct items)
    const correctPoolCount = activeIngredients.filter(i => i.isCorrect).length;
    const hasEnoughSelection = finalIngredients.length === 5;

    // Special check for Spaghetti: If there are exactly 5 correct ingredients in the pool, 
    // and they pick 5 correct ones, they win.
    // For Lumpia: If they pick 5 items and all are from the (now 6) correct items, they win.
    if (allCorrect && hasEnoughSelection) {
      setGameState('VICTORY');
    } else {
      setGameState('DEFEAT');
    }
  }, [gameType]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    if (timeLeft <= 0) {
      evaluateGame(selectedIngredients);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, timeLeft, selectedIngredients, evaluateGame]);

  const handleIngredientDrop = (id: string) => {
    if (gameState !== 'PLAYING' || selectedIngredients.length >= 5) return;

    const ingredientId = typeof id === 'string' ? id : mobileSelectedId;
    if (!ingredientId || selectedIngredients.includes(ingredientId)) return;

    const newSelected = [...selectedIngredients, ingredientId];
    setSelectedIngredients(newSelected);
    setMobileSelectedId(null);

    if (newSelected.length === 5) {
      setTimeout(() => evaluateGame(newSelected), 300);
    }
  };

  const handleIngredientSelect = (id: string) => {
    if (gameState !== 'PLAYING' || selectedIngredients.length >= 5) return;
    setMobileSelectedId(id);
  };

  if (gameState === 'START') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#FDFBF7] relative overflow-hidden">
        {/* Background Decorative Icons */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 rotate-12"><ChefHat size={120} /></div>
          <div className="absolute bottom-10 right-10 -rotate-12"><ChefHat size={150} /></div>
          <div className="absolute top-1/2 left-20 -translate-y-1/2 -rotate-12"><Pizza size={100} /></div>
        </div>
        
        <div className="max-w-2xl w-full text-center space-y-12 z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-9xl font-black text-primary drop-shadow-xl tracking-tighter italic">
              KITCHEN RUSH
            </h1>
            <p className="text-xl md:text-2xl font-medium text-slate-600 max-w-lg mx-auto leading-relaxed">
              Step into the kitchen! Pick your dish and select the correct 5 ingredients before time runs out.
            </p>
          </div>
          
          <div className="flex flex-col gap-6 items-center">
            {/* Primary Game Button */}
            <Button 
              onClick={() => startGame('SPAGHETTI')} 
              size="lg" 
              className="h-20 px-16 text-3xl font-black bg-primary hover:bg-primary/90 rounded-3xl shadow-[0_12px_0_0_#9a3412] active:shadow-none active:translate-y-2 transition-all gap-4 w-full max-w-sm"
            >
              <Play className="w-10 h-10 fill-current" />
              COOK SPAGHETTI
            </Button>
            
            <div className="flex items-center gap-4 w-full max-w-sm">
               <div className="h-px bg-slate-200 flex-1" />
               <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">or try</span>
               <div className="h-px bg-slate-200 flex-1" />
            </div>

            {/* Secondary Game Button */}
            <Button 
              onClick={() => startGame('LUMPIA')} 
              variant="outline"
              className="h-14 px-10 text-xl font-black border-2 border-accent text-accent hover:bg-accent/10 rounded-2xl transition-all w-full max-w-xs"
            >
              LUMPIA RUSH
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F1F0] relative overflow-hidden flex items-center justify-center">
      {/* Table Background Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/marble-white.png')]" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,rgba(0,0,0,0.1)_1px,transparent_0)] bg-[length:40px_40px]" />
      </div>

      {/* HUD - Part of background visually */}
      <HUD timeLeft={timeLeft} selectedCount={selectedIngredients.length} />

      <div className="relative w-full h-full flex items-center justify-center min-h-screen">
        {/* Central Cooking Area */}
        <div className="relative z-20">
          <PotDropZone 
            onDrop={handleIngredientDrop}
            isDraggingOver={isDraggingOver}
            setIsDraggingOver={setIsDraggingOver}
            selectedCount={selectedIngredients.length}
            gameType={gameType}
          />
        </div>

        {/* Circular Ring of Ingredients */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="relative w-full h-full flex items-center justify-center">
            {shuffledIngredients.map((ingredient, index) => {
              const total = shuffledIngredients.length;
              const angle = (index * (2 * Math.PI) / total) - (Math.PI / 2);
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <div 
                  key={ingredient.id}
                  className="absolute pointer-events-auto transition-transform duration-500 ease-out"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: `translate(-50%, -50%)`, 
                  }}
                >
                  <IngredientTile
                    ingredient={ingredient}
                    onSelect={handleIngredientSelect}
                    isDisabled={selectedIngredients.includes(ingredient.id)}
                    isSelectedForMobile={mobileSelectedId === ingredient.id}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Overlays for Game End */}
      {(gameState === 'VICTORY' || gameState === 'DEFEAT') && (
        <ResultScreen 
          isVictory={gameState === 'VICTORY'}
          gameType={gameType}
          onReset={() => startGame(gameType)}
          onReturnMenu={returnToMenu}
        />
      )}
    </div>
  );
}
