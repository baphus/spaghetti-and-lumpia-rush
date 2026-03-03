
"use client"

import React, { useState, useEffect, useCallback } from 'react';
import { HUD } from './HUD';
import { IngredientTile } from './IngredientTile';
import { PotDropZone } from './PotDropZone';
import { ResultScreen } from './ResultScreen';
import { INGREDIENTS } from '@/lib/game-data';
import { Button } from '@/components/ui/button';
import { Play, ChefHat } from 'lucide-react';
import { cn } from '@/lib/utils';

type GameState = 'START' | 'PLAYING' | 'VICTORY' | 'DEFEAT';

export default function SpaghettiRush() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [mobileSelectedId, setMobileSelectedId] = useState<string | null>(null);
  const [radius, setRadius] = useState(300);

  // Update circle radius based on screen size
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const minDim = Math.min(width, height);
      
      if (width < 640) {
        setRadius(minDim * 0.38); // Closer for mobile
      } else {
        setRadius(minDim * 0.35); // Comfortable distance for desktop
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const startGame = () => {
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

  const evaluateGame = useCallback((finalIngredients: string[]) => {
    if (finalIngredients.length < 5) {
      setGameState('DEFEAT');
      return;
    }

    const allCorrect = finalIngredients.every(id => {
      const ingredient = INGREDIENTS.find(i => i.id === id);
      return ingredient?.isCorrect === true;
    });

    const hasAllFiveCorrect = INGREDIENTS.filter(i => i.isCorrect).every(i => finalIngredients.includes(i.id));

    if (allCorrect && hasAllFiveCorrect) {
      setGameState('VICTORY');
    } else {
      setGameState('DEFEAT');
    }
  }, []);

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

    const ingredientId = id || mobileSelectedId;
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
        {/* Background Kitchen Elements */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 rotate-12"><ChefHat size={120} /></div>
          <div className="absolute bottom-10 right-10 -rotate-12"><ChefHat size={150} /></div>
        </div>
        
        <div className="max-w-2xl w-full text-center space-y-8 z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-9xl font-black text-primary drop-shadow-xl tracking-tighter italic">
              SPAGHETTI RUSH
            </h1>
            <p className="text-xl md:text-2xl font-medium text-slate-600 max-w-lg mx-auto leading-relaxed">
              Step into the kitchen! Select the correct 5 ingredients before the timer runs out.
            </p>
          </div>
          <Button 
            onClick={startGame} 
            size="lg" 
            className="h-20 px-16 text-3xl font-black bg-primary hover:bg-primary/90 rounded-3xl shadow-[0_15px_0_0_#9a3412] active:shadow-none active:translate-y-2 transition-all gap-4"
          >
            <Play className="w-10 h-10 fill-current" />
            COOK NOW
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F1F0] relative overflow-hidden flex items-center justify-center">
      {/* Top-down kitchen background details */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Countertop Marble Effect */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,rgba(0,0,0,0.1)_1px,transparent_0)] bg-[length:40px_40px]" />
        
        {/* Kitchen Borders (Cabinets) */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-slate-200 border-b-2 border-slate-300" />
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-slate-200 border-t-2 border-slate-300" />
        
        {/* Decorative Kitchen Items */}
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-slate-200/50 border-4 border-slate-300/50 flex items-center justify-center">
           <span className="text-slate-400 font-bold uppercase tracking-widest text-xs opacity-50">Prep Board</span>
        </div>
      </div>

      <HUD timeLeft={timeLeft} selectedCount={selectedIngredients.length} />

      {/* Main Game Arena */}
      <div className="relative w-full h-full flex items-center justify-center min-h-screen pt-16">
        
        {/* Central Pot */}
        <div className="relative z-20">
          <PotDropZone 
            onDrop={handleIngredientDrop}
            isDraggingOver={isDraggingOver}
            setIsDraggingOver={setIsDraggingOver}
            selectedCount={selectedIngredients.length}
          />
        </div>

        {/* Circular Ingredients Arrangement */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="relative w-full h-full flex items-center justify-center">
            {INGREDIENTS.map((ingredient, index) => {
              const total = INGREDIENTS.length;
              // Angle calculated to place first item at the top (subtract PI/2)
              const angle = (index * (2 * Math.PI) / total) - (Math.PI / 2);
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <div 
                  key={ingredient.id}
                  className="absolute pointer-events-auto transition-transform duration-500 ease-out"
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    // Adjust for the size of the IngredientTile (roughly 100px wide/high)
                    marginLeft: '-50px', 
                    marginTop: '-50px'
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

      {(gameState === 'VICTORY' || gameState === 'DEFEAT') && (
        <ResultScreen 
          isVictory={gameState === 'VICTORY'}
          onReset={startGame}
          onReturnMenu={returnToMenu}
        />
      )}
    </div>
  );
}
