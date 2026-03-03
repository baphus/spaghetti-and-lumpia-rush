
import { PlaceHolderImages } from './placeholder-images';

export interface Ingredient {
  id: string;
  name: string;
  img: string;
  isCorrect: boolean;
  hint: string;
}

/**
 * Ingredients for Spaghetti Rush
 * Required: Pasta, Tomato Sauce, Ground Meat, Garlic, Onion
 */
export const SPAGHETTI_INGREDIENTS: Ingredient[] = [
  /* Spaghetti - Correct Ingredients */
  { id: 's1', name: 'Spaghetti Pasta', img: PlaceHolderImages.find(img => img.id === 'spaghetti-pasta')?.imageUrl || '', isCorrect: true, hint: 'spaghetti pasta' },
  { id: 's2', name: 'Tomato Sauce', img: PlaceHolderImages.find(img => img.id === 'tomato-sauce')?.imageUrl || '', isCorrect: true, hint: 'tomato sauce' },
  { id: 's3', name: 'Ground Meat', img: PlaceHolderImages.find(img => img.id === 'ground-meat')?.imageUrl || '', isCorrect: true, hint: 'ground meat' },
  { id: 's4', name: 'Garlic', img: PlaceHolderImages.find(img => img.id === 'garlic')?.imageUrl || '', isCorrect: true, hint: 'garlic bulb' },
  { id: 's5', name: 'Onion', img: PlaceHolderImages.find(img => img.id === 'onion')?.imageUrl || '', isCorrect: true, hint: 'yellow onion' },
  
  /* Spaghetti - Incorrect Ingredients */
  { id: 's6', name: 'Chocolate Syrup', img: PlaceHolderImages.find(img => img.id === 'chocolate-syrup')?.imageUrl || '', isCorrect: false, hint: 'chocolate syrup' },
  { id: 's7', name: 'Banana Slices', img: PlaceHolderImages.find(img => img.id === 'banana-slices')?.imageUrl || '', isCorrect: false, hint: 'banana slices' },
  { id: 's8', name: 'Marshmallows', img: PlaceHolderImages.find(img => img.id === 'marshmallows')?.imageUrl || '', isCorrect: false, hint: 'white marshmallows' },
  { id: 's9', name: 'Toothpaste', img: PlaceHolderImages.find(img => img.id === 'toothpaste')?.imageUrl || '', isCorrect: false, hint: 'toothpaste tube' },
  { id: 's10', name: 'Fish Sauce', img: PlaceHolderImages.find(img => img.id === 'fish-sauce')?.imageUrl || '', isCorrect: false, hint: 'fish sauce' },
];

/**
 * Ingredients for Lumpia Rush
 * Correct Options: Ground Pork, Carrots, Cabbage, Garlic, Onion, Bean Sprouts
 */
export const LUMPIA_INGREDIENTS: Ingredient[] = [
  /* Lumpia - Correct Ingredients */
  { id: 'l1', name: 'Ground Pork', img: PlaceHolderImages.find(img => img.id === 'ground-pork')?.imageUrl || '', isCorrect: true, hint: 'raw meat' },
  { id: 'l2', name: 'Carrots', img: PlaceHolderImages.find(img => img.id === 'carrots')?.imageUrl || '', isCorrect: true, hint: 'shredded carrots' },
  { id: 'l3', name: 'Cabbage', img: PlaceHolderImages.find(img => img.id === 'cabbage')?.imageUrl || '', isCorrect: true, hint: 'cabbage' },
  { id: 'l4', name: 'Garlic', img: PlaceHolderImages.find(img => img.id === 'garlic')?.imageUrl || '', isCorrect: true, hint: 'garlic bulb' },
  { id: 'l5', name: 'Onion', img: PlaceHolderImages.find(img => img.id === 'onion')?.imageUrl || '', isCorrect: true, hint: 'yellow onion' },
  { id: 'l6', name: 'Bean Sprouts', img: PlaceHolderImages.find(img => img.id === 'bean-sprouts')?.imageUrl || '', isCorrect: true, hint: 'bean sprouts' },
  
  /* Lumpia - Incorrect Ingredients */
  { id: 'l7', name: 'Strawberry', img: PlaceHolderImages.find(img => img.id === 'strawberry')?.imageUrl || '', isCorrect: false, hint: 'strawberry' },
  { id: 'l8', name: 'Ice Cream', img: PlaceHolderImages.find(img => img.id === 'ice-cream')?.imageUrl || '', isCorrect: false, hint: 'ice cream' },
  { id: 'l9', name: 'Pizza Slice', img: PlaceHolderImages.find(img => img.id === 'pizza')?.imageUrl || '', isCorrect: false, hint: 'pizza slice' },
  { id: 'l10', name: 'Battery', img: PlaceHolderImages.find(img => img.id === 'battery')?.imageUrl || '', isCorrect: false, hint: 'battery' },
  { id: 'l11', name: 'Old Shoe', img: PlaceHolderImages.find(img => img.id === 'shoe')?.imageUrl || '', isCorrect: false, hint: 'old shoe' },
];
