import { PlaceHolderImages } from './placeholder-images';

/**
 * INGREDIENT IMAGE REPLACEMENT GUIDE:
 * To swap images, update the 'imageUrl' fields in 'src/lib/placeholder-images.json'
 * for the corresponding IDs (e.g., 'spaghetti-pasta', 'tomato-sauce', etc.)
 */

export interface Ingredient {
  id: string;
  name: string;
  img: string;
  isCorrect: boolean;
  hint: string;
}

export const INGREDIENTS: Ingredient[] = [
  { 
    id: '1', 
    name: 'Spaghetti Pasta', 
    img: PlaceHolderImages.find(img => img.id === 'spaghetti-pasta')?.imageUrl || '', 
    isCorrect: true,
    hint: 'spaghetti pasta'
  },
  { 
    id: '2', 
    name: 'Tomato Sauce', 
    img: PlaceHolderImages.find(img => img.id === 'tomato-sauce')?.imageUrl || '', 
    isCorrect: true,
    hint: 'tomato sauce'
  },
  { 
    id: '3', 
    name: 'Ground Meat', 
    img: PlaceHolderImages.find(img => img.id === 'ground-meat')?.imageUrl || '', 
    isCorrect: true,
    hint: 'ground meat'
  },
  { 
    id: '4', 
    name: 'Garlic', 
    img: PlaceHolderImages.find(img => img.id === 'garlic')?.imageUrl || '', 
    isCorrect: true,
    hint: 'garlic'
  },
  { 
    id: '5', 
    name: 'Onion', 
    img: PlaceHolderImages.find(img => img.id === 'onion')?.imageUrl || '', 
    isCorrect: true,
    hint: 'onion'
  },
  { 
    id: '6', 
    name: 'Chocolate Syrup', 
    img: PlaceHolderImages.find(img => img.id === 'chocolate-syrup')?.imageUrl || '', 
    isCorrect: false,
    hint: 'chocolate syrup'
  },
  { 
    id: '7', 
    name: 'Banana Slices', 
    img: PlaceHolderImages.find(img => img.id === 'banana-slices')?.imageUrl || '', 
    isCorrect: false,
    hint: 'banana slices'
  },
  { 
    id: '8', 
    name: 'Marshmallows', 
    img: PlaceHolderImages.find(img => img.id === 'marshmallows')?.imageUrl || '', 
    isCorrect: false,
    hint: 'marshmallows'
  },
  { 
    id: '9', 
    name: 'Toothpaste', 
    img: PlaceHolderImages.find(img => img.id === 'toothpaste')?.imageUrl || '', 
    isCorrect: false,
    hint: 'toothpaste'
  },
  { 
    id: '10', 
    name: 'Fish Sauce', 
    img: PlaceHolderImages.find(img => img.id === 'fish-sauce')?.imageUrl || '', 
    isCorrect: false,
    hint: 'fish sauce'
  },
];
