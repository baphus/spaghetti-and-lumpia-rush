"use client"

import React, { useState, useEffect, useCallback } from 'react';
import { HUD } from './HUD';
import { IngredientTile } from './IngredientTile';
import { PotDropZone } from './PotDropZone';
import { ResultScreen } from './ResultScreen';
import { INGREDIENTS, Ingredient } from '@/lib/game-data';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

type GameState = 'START' | 'PLAYING' | 'VICTORY' | 'DEFEAT';

export default function SpaghettiRush() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [mobileSelectedId, setMobileSelectedId] = useState<string | null>(null);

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
    // Exactly 5 ingredients must be selected
    if (finalIngredients.length < 5) {
      setGameState('DEFEAT');
      return;
    }

    const allCorrect = finalIngredients.every(id => {
      const ingredient = INGREDIENTS.find(i => i.id === id);
      return ingredient?.isCorrect === true;
    });

    // To win, you must have all 5 correct ingredients
    const hasAllFiveCorrect = INGREDIENTS.filter(i => i.isCorrect).every(i => finalIngredients.includes(i.id));

    if (allCorrect && hasAllFiveCorrect) {
      setGameState('VICTORY');
    } else {
      setGameState('DEFEAT');
    }
  }, []);

  // Timer logic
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

    // Use drop ID (desktop) or mobile selected ID (tap logic)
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
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-black text-primary drop-shadow-lg tracking-tighter">
              SPAGHETTI RUSH
            </h1>
            <p className="text-xl md:text-2xl font-medium text-slate-600 max-w-lg mx-auto leading-relaxed">
              Choose the correct 5 ingredients before the pasta becomes mushy. You have 60 seconds.
            </p>
          </div>
          <Button 
            onClick={startGame} 
            size="lg" 
            className="h-16 px-12 text-2xl font-bold bg-primary hover:bg-primary/90 rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95 gap-3"
          >
            <Play className="w-8 h-8 fill-current" />
            START GAME
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 md:px-10 bg-background overflow-x-hidden">
      <HUD timeLeft={timeLeft} selectedCount={selectedIngredients.length} />

      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-120px)] relative">
        {/* Pot in center */}
        <div className="my-8 relative z-20">
          <PotDropZone 
            onDrop={handleIngredientDrop}
            isDraggingOver={isDraggingOver}
            setIsDraggingOver={setIsDraggingOver}
            selectedCount={selectedIngredients.length}
          />
        </div>

        {/* Ingredient Circle */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 md:gap-8 w-full">
          {INGREDIENTS.map((ingredient) => (
            <IngredientTile
              key={ingredient.id}
              ingredient={ingredient}
              onSelect={handleIngredientSelect}
              isDisabled={selectedIngredients.includes(ingredient.id)}
              isSelectedForMobile={mobileSelectedId === ingredient.id}
            />
          ))}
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
