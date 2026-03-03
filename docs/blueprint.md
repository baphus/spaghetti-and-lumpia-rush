# **App Name**: Spaghetti Rush

## Core Features:

- Game Start & Instructions: Displays the game title, instructions on how to play, and a 'Start Game' button.
- Interactive Ingredient Tiles: Presents 10 ingredient tiles; allows players to select 5 ingredients via drag-and-drop (desktop) or tap-and-confirm (mobile), disabling selected tiles.
- Pot Drop Zone: A central visual pot that acts as the drop zone for ingredients, with a simple boiling animation.
- Countdown Timer: A top-HUD element displaying the 60-second game timer, counting down to zero.
- Ingredient Selection Counter: A top-HUD element showing the player's progress as 'X/5 Ingredients Selected'.
- Game State and Evaluation Logic: Manages game flow, tracking selected ingredients and triggering game evaluation either after 5 ingredients are chosen or the timer reaches zero. Checks if all 5 chosen ingredients are correct to determine victory or defeat.
- Result Screens & Navigation: Displays either a 'Victory' or 'Defeat' screen with a relevant message and imagery, providing buttons to 'Play Again' or 'Return to Menu'.

## Style Guidelines:

- Primary interactive color: A vibrant, warm reddish-orange (#CF4517) that evokes fresh tomatoes and energy, providing a strong contrast against lighter elements for key actions and highlights.
- Background color: A soft, almost imperceptibly warm off-white (#F4F1F0). This provides a clean, inviting canvas that maintains a subtle connection to the primary hue, ensuring a light and spacious feel.
- Accent color: A soft, inviting rosy pink (#E0859C) is chosen to provide a visually harmonious alternative for secondary interactive elements or to draw attention without competing with the primary call-to-action color.
- Body and headline font: 'Poppins', a clean geometric sans-serif, provides a modern, precise, yet friendly aesthetic suitable for all textual content, including game titles, instructions, and HUD elements.
- Ingredient tiles will use simple, illustrative images. Other UI elements like buttons will utilize clear and universally recognizable icons to guide player interaction, complementing the minimalist aesthetic.
- The layout adheres to a clear top-down table view: a central pot drop zone is flanked by 10 ingredient tiles. The top HUD remains concise, featuring the timer and ingredient counter, optimized for readability and minimal distraction.
- Subtle animations are integrated for feedback and engagement, including a gentle boiling effect in the pot and smooth transitions for ingredient placement, enhancing the game's interactive and lively feel.