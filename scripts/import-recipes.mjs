/**
 * Usage: node scripts/import-recipes.mjs
 * Add new recipes ONLY to the `recipes` array below.
 * Already-imported recipes are skipped automatically.
 */
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://mpmogysbkpphqjquqlrq.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wbW9neXNia3BwaHFqcXVxbHJxIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MzM3NTYwMywiZXhwIjoyMDg4OTUxNjAzfQ.Sio8WXnu6DEJCzJ1je8Fp2BhnLtXZd1hCYc1u960c34'
)

// ─── Add new recipes here ────────────────────────────────────────────────────
const recipes = [
  {
    "title": "High-Protein Strawberry Cheesecake",
    "description": "Blended baked cheesecake made with Greek yogurt, cream cheese, eggs, and fresh strawberries — no crust needed",
    "category": "snack",
    "protein_source": "eggs",
    "cook_method": "oven",
    "prep_time_minutes": 50,
    "servings": 6,
    "notes": "Sweetener to taste — start with 2-3 tbsp and adjust. Let cool completely before slicing for best texture. Top with fresh strawberries, honey, or whipped cream.",
    "ingredients": [
      { "quantity": 400, "unit": "g", "name": "strawberries (about 2.5 cups)" },
      { "quantity": 350, "unit": "g", "name": "Greek yogurt (about 1.5 cups)" },
      { "quantity": 150, "unit": "g", "name": "cream cheese (about 2/3 cup)" },
      { "quantity": 5, "unit": "", "name": "eggs" },
      { "quantity": 3, "unit": "tbsp", "name": "sweetener of choice, to taste" }
    ],
    "instructions": [
      "Preheat oven to 385°F.",
      "Add strawberries, Greek yogurt, cream cheese, eggs, and sweetener to a blender.",
      "Blend until completely smooth.",
      "Pour mixture into a greased baking mold.",
      "Bake for 40 minutes until set.",
      "Let cool completely before serving."
    ]
  },
  {
    "title": "Pizza Onion Ring Chips",
    "description": "Thinly sliced onion rings baked on a bed of parmesan and mozzarella with pepperoni and Italian seasoning until crispy",
    "category": "snack",
    "cook_method": "oven",
    "prep_time_minutes": 45,
    "servings": 4,
    "notes": "Use a mandoline to get even 1/4 inch slices. Let cool for a full 10 minutes after baking — they crisp up as they cool. Cooking spray helps them get golden without burning.",
    "ingredients": [
      { "quantity": 1, "unit": "medium", "name": "onion, thinly sliced 1/4 inch" },
      { "quantity": 0.5, "unit": "cup", "name": "parmesan cheese, freshly grated" },
      { "quantity": 0.5, "unit": "cup", "name": "mozzarella cheese, shredded" },
      { "quantity": 16, "unit": "", "name": "pepperoni slices" },
      { "quantity": 1, "unit": "pinch", "name": "Italian seasoning to taste" },
      { "quantity": 1, "unit": "", "name": "cooking spray" }
    ],
    "instructions": [
      "Preheat oven to 400°F.",
      "Slice onion thinly using a mandoline at 1/4 inch thickness.",
      "Line a baking tray with parchment paper.",
      "Spread an even layer of parmesan and mozzarella on the parchment.",
      "Lay onion slices on top of the cheese.",
      "Add pepperoni slices and grate additional parmesan on top.",
      "Season with Italian seasoning and spray with cooking spray.",
      "Bake for 20-30 minutes until golden brown.",
      "Allow to cool for 10 minutes before serving — they will crisp up as they cool."
    ]
  },
  {
    "title": "Homemade Carnivore Bars",
    "description": "Dehydrated ground beef bound with tallow and honey — a dense, portable, shelf-stable protein bar",
    "category": "snack",
    "protein_source": "beef",
    "cook_method": "oven",
    "prep_time_minutes": 300,
    "servings": 12,
    "notes": "Dehydrating takes about 4 hours at 300°F — prop the oven door open slightly with a wooden spoon for air circulation. A dehydrator works too. The bars harden in the fridge and can be wrapped individually in parchment for easy grab-and-go. Add freeze-dried fruit for a sweeter bar.",
    "ingredients": [
      { "quantity": 2, "unit": "lbs", "name": "ground beef" },
      { "quantity": 1, "unit": "pint", "name": "beef tallow" },
      { "quantity": 5, "unit": "tsp", "name": "honey" },
      { "quantity": 1, "unit": "pinch", "name": "sea salt" },
      { "quantity": 1, "unit": "cup", "name": "freeze-dried fruit (optional)" }
    ],
    "instructions": [
      "Cook ground beef in a pan over medium heat until fully cooked.",
      "Strain and discard the fat.",
      "Spread cooked beef on a baking sheet and dehydrate in oven at 300°F for about 4 hours, propping the door open with a wooden spoon for circulation, until completely dry.",
      "Transfer dried beef to a food processor and blitz until small and crumbly.",
      "Melt tallow in a saucepan and stir in honey and sea salt.",
      "Pour tallow mixture over the crumbled beef and mix well.",
      "Add freeze-dried fruit if using and stir to combine.",
      "Press mixture into a parchment-lined pan or mold.",
      "Refrigerate for a few hours until fully hardened.",
      "Cut into bars and wrap individually in parchment paper.",
      "Store in the fridge."
    ]
  },
  {
    "title": "Meatloaf Muffins",
    "description": "Individual baked meatloaf portions in a muffin pan topped with a sweet and tangy glaze — broiled for a caramelized finish",
    "category": "main",
    "protein_source": "beef",
    "cook_method": "oven",
    "prep_time_minutes": 35,
    "servings": 4,
    "notes": "Grease the muffin pan well before filling. Bake without sauce first, then add sauce and broil for just 2 minutes to caramelize. Watch closely under the broiler.",
    "ingredients": [
      { "quantity": 2, "unit": "lbs", "name": "ground beef" },
      { "quantity": 0.25, "unit": "", "name": "yellow onion, finely chopped" },
      { "quantity": 2, "unit": "cloves", "name": "garlic, minced" },
      { "quantity": 2, "unit": "tbsp", "name": "Worcestershire sauce" },
      { "quantity": 2, "unit": "", "name": "eggs" },
      { "quantity": 0.75, "unit": "cup", "name": "breadcrumbs" },
      { "quantity": 1, "unit": "tsp", "name": "salt" },
      { "quantity": 0.5, "unit": "tsp", "name": "pepper" },
      { "quantity": 0.33, "unit": "cup", "name": "ketchup" },
      { "quantity": 3, "unit": "tbsp", "name": "brown sugar" },
      { "quantity": 1, "unit": "tbsp", "name": "mustard" },
      { "quantity": 1, "unit": "tbsp", "name": "Worcestershire sauce (for sauce)" }
    ],
    "instructions": [
      "Preheat oven to 375°F and grease a muffin pan.",
      "Mix ground beef, onion, garlic, Worcestershire, eggs, breadcrumbs, salt, and pepper until well combined.",
      "Divide mixture evenly into muffin pan cavities.",
      "Bake for 25 minutes.",
      "Mix ketchup, brown sugar, mustard, and Worcestershire together to make the sauce.",
      "Remove muffins from oven and spoon sauce over each one.",
      "Broil for 2 minutes until sauce is caramelized.",
      "Let rest a few minutes before serving."
    ]
  },
  {
    "title": "Spinach Stuffed Crispy Ham Pockets",
    "description": "Cream cheese and spinach rolled in sliced ham, coated in egg wash and parmesan, and air fried until crispy",
    "category": "snack",
    "protein_source": "pork",
    "cook_method": "oven",
    "prep_time_minutes": 20,
    "servings": 4,
    "notes": "Roll the filling tightly in the ham so it holds together during air frying. Parmesan coating gets very crispy — do not skip it.",
    "ingredients": [
      { "quantity": 4, "unit": "oz", "name": "cream cheese, softened" },
      { "quantity": 1, "unit": "handful", "name": "fresh spinach, chopped" },
      { "quantity": 0.25, "unit": "cup", "name": "mozzarella, shredded" },
      { "quantity": 8, "unit": "slices", "name": "deli ham" },
      { "quantity": 1, "unit": "", "name": "egg, beaten (for egg wash)" },
      { "quantity": 0.25, "unit": "cup", "name": "parmesan, grated" }
    ],
    "instructions": [
      "Mix cream cheese, chopped spinach, and mozzarella together until well combined.",
      "Spoon filling onto each slice of ham and roll tightly into a pocket.",
      "Dip each roll in egg wash then coat with grated parmesan.",
      "Air fry at 400°F for 6-10 minutes until golden and crispy."
    ]
  },
  {
    "title": "Crispy Salami Tacos",
    "description": "Cream cheese and spinach folded into salami shells, coated in egg wash and parmesan, and air fried until crispy",
    "category": "snack",
    "protein_source": "pork",
    "cook_method": "oven",
    "prep_time_minutes": 15,
    "servings": 4,
    "notes": "Fold the salami in half like a taco shell around the filling before coating. Makes 6-8 tacos. The parmesan crust gets very crispy in the air fryer.",
    "ingredients": [
      { "quantity": 4, "unit": "oz", "name": "cream cheese, softened" },
      { "quantity": 1, "unit": "handful", "name": "fresh spinach, chopped" },
      { "quantity": 8, "unit": "slices", "name": "salami" },
      { "quantity": 1, "unit": "", "name": "egg, beaten (for egg wash)" },
      { "quantity": 0.25, "unit": "cup", "name": "parmesan, grated" }
    ],
    "instructions": [
      "Mix cream cheese and chopped spinach together until well combined.",
      "Spoon filling onto each salami slice and fold in half like a taco.",
      "Dip each taco in egg wash then coat with grated parmesan.",
      "Air fry at 400°F for 6-8 minutes until golden and crispy."
    ]
  },
  {
    "title": "Enoki Mushroom Beef Rolls",
    "description": "Thinly sliced beef wrapped around enoki mushrooms, sauteed over onions, and finished with a dashi broth and egg",
    "category": "main",
    "protein_source": "beef",
    "cook_method": "stove",
    "prep_time_minutes": 30,
    "servings": 4,
    "notes": "Use thinly sliced beef chuck roll — ask your butcher or look for shabu shabu style slices. Roll the beef tightly around small bunches of enoki. The egg is poured on at the end and cooked gently over the rolls. Top with sliced scallions to serve.",
    "ingredients": [
      { "quantity": 1, "unit": "lb", "name": "thinly sliced beef chuck roll" },
      { "quantity": 7, "unit": "oz", "name": "enoki mushrooms" },
      { "quantity": 1, "unit": "large", "name": "onion, sliced" },
      { "quantity": 2, "unit": "", "name": "eggs, whisked" },
      { "quantity": 0.5, "unit": "cup", "name": "water" },
      { "quantity": 1, "unit": "dash", "name": "Hondashi" },
      { "quantity": 0.25, "unit": "cup", "name": "mirin" },
      { "quantity": 2, "unit": "tbsp", "name": "soy sauce" },
      { "quantity": 2, "unit": "tbsp", "name": "oil" },
      { "quantity": 2, "unit": "stalks", "name": "scallions, sliced (for topping)" }
    ],
    "instructions": [
      "Break enoki mushrooms into small bunches.",
      "Wrap each bunch tightly with a slice of beef and set aside.",
      "Heat oil in a pan over medium heat and saute sliced onions until softened.",
      "Place beef rolls on top of the sauteing onions.",
      "Cook rolls until beef is browned on all sides.",
      "Combine water, Hondashi, mirin, and soy sauce in a small bowl and pour over the beef rolls.",
      "Let simmer for a few minutes until sauce reduces slightly.",
      "Pour whisked eggs evenly over the rolls and cook until just set.",
      "Top with sliced scallions and serve."
    ]
  },
  {
    "title": "Chicken Alfredo Hot Pocket",
    "description": "Ground chicken flattened into a thin shell, stuffed with broccoli, mozzarella, and Alfredo sauce, coated in parmesan and air fried",
    "category": "main",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 25,
    "servings": 2,
    "notes": "Flatten the chicken between greased parchment and plastic wrap for the best thin even shell. Seal the edges firmly so the filling stays inside. Let cool a few minutes before eating — the inside gets very hot.",
    "ingredients": [
      { "quantity": 4, "unit": "oz", "name": "ground chicken" },
      { "quantity": 0.5, "unit": "cup", "name": "broccoli, finely chopped" },
      { "quantity": 2, "unit": "slices", "name": "mozzarella cheese" },
      { "quantity": 3, "unit": "tbsp", "name": "Alfredo sauce" },
      { "quantity": 1, "unit": "", "name": "egg, whisked (for egg wash)" },
      { "quantity": 0.5, "unit": "cup", "name": "parmesan, grated" }
    ],
    "instructions": [
      "Place ground chicken between greased parchment paper and plastic wrap and flatten into a thin circle.",
      "Add broccoli, mozzarella, and Alfredo sauce to the center.",
      "Fold the edges over the filling and press to seal tightly.",
      "Coat both sides with egg wash then press into grated parmesan to coat.",
      "Air fry at 400°F for 10-15 minutes until golden and cooked through.",
      "Let cool for a few minutes before serving."
    ]
  },
  {
    "title": "High-Protein Chocolate Lava Cake",
    "description": "Blended cottage cheese chocolate cake with dark chocolate chips baked until fudgy — a clean high-protein dessert",
    "category": "snack",
    "cook_method": "oven",
    "prep_time_minutes": 35,
    "servings": 6,
    "notes": "Blend the cottage cheese completely smooth before mixing with other ingredients. Do not overbake — it should be fudgy in the center. Drizzle with melted dark chocolate for extra indulgence.",
    "ingredients": [
      { "quantity": 500, "unit": "g", "name": "cottage cheese, blended smooth (about 2 cups)" },
      { "quantity": 2, "unit": "tbsp", "name": "maple syrup" },
      { "quantity": 1, "unit": "", "name": "egg" },
      { "quantity": 0.33, "unit": "cup", "name": "cocoa powder" },
      { "quantity": 0.25, "unit": "cup", "name": "mini dark chocolate chips" },
      { "quantity": 2, "unit": "tbsp", "name": "melted dark chocolate (optional, for drizzle)" }
    ],
    "instructions": [
      "Preheat oven to 375°F.",
      "Blend cottage cheese until completely smooth.",
      "Mix blended cottage cheese with maple syrup, egg, and cocoa powder until well combined.",
      "Fold in mini dark chocolate chips.",
      "Pour into a greased baking dish or individual ramekins.",
      "Bake for 25 minutes until set but still fudgy in the center.",
      "Drizzle with melted chocolate if desired and serve."
    ]
  },
  {
    "title": "Carnivore Pizza Rolls",
    "description": "Melted whole milk mozzarella layered with pepperoni, Italian sausage, and bacon then rolled into a burrito-style pizza roll",
    "category": "snack",
    "protein_source": "pork",
    "cook_method": "oven",
    "prep_time_minutes": 15,
    "servings": 6,
    "notes": "Use whole milk mozzarella — part skim will not melt correctly. Cool for 2 minutes before rolling or the cheese will tear. Serve with ranch or marinara for dipping. Makes 6 rolls.",
    "ingredients": [
      { "quantity": 2, "unit": "cups", "name": "whole milk mozzarella, shredded" },
      { "quantity": 6, "unit": "large", "name": "pepperoni slices" },
      { "quantity": 0.25, "unit": "cup", "name": "Italian sausage, cooked" },
      { "quantity": 0.25, "unit": "cup", "name": "bacon, cooked and crumbled" },
      { "quantity": 1, "unit": "pinch", "name": "Italian herb seasoning (optional)" },
      { "quantity": 0.25, "unit": "cup", "name": "buttermilk ranch or marinara for dipping (optional)" }
    ],
    "instructions": [
      "Preheat oven to 375°F and line a baking sheet with parchment paper or a silicone mat.",
      "Layer one pepperoni slice on the baking sheet, then top with 1/6 of the mozzarella, 1/6 of the sausage, and 1/6 of the bacon.",
      "Repeat to make 6 stacks.",
      "Sprinkle each stack with Italian herb seasoning if using.",
      "Bake for 8 minutes until cheese is fully melted.",
      "Remove from oven and cool for 2 minutes.",
      "Roll each stack into a tight burrito shape and serve immediately with dipping sauce."
    ]
  },
  {
    "title": "High-Protein Chocolate Cheesecake",
    "description": "Single-serve baked chocolate cheesecake made with Greek yogurt and cream cheese — chilled and ready in under 30 minutes of active time",
    "category": "snack",
    "protein_source": "eggs",
    "cook_method": "oven",
    "prep_time_minutes": 20,
    "servings": 1,
    "notes": "Bake in a greased ramekin. Let chill for a few hours before eating for best texture — it firms up significantly as it cools.",
    "ingredients": [
      { "quantity": 0.25, "unit": "cup", "name": "Greek yogurt" },
      { "quantity": 3, "unit": "oz", "name": "cream cheese, softened" },
      { "quantity": 1.5, "unit": "tbsp", "name": "unsweetened cocoa powder" },
      { "quantity": 3, "unit": "tbsp", "name": "powdered sweetener of choice" },
      { "quantity": 1, "unit": "large", "name": "egg" }
    ],
    "instructions": [
      "Preheat oven to 350°F.",
      "Mix Greek yogurt, cream cheese, cocoa powder, sweetener, and egg together until smooth.",
      "Pour into a greased ramekin.",
      "Bake for 15-20 minutes until just set.",
      "Let chill for a few hours before serving."
    ]
  },
  {
    "title": "High-Protein Apple Cake",
    "description": "Blended cottage cheese and apple cake baked in ramekins — naturally sweetened and packed with protein",
    "category": "snack",
    "protein_source": "yogurt",
    "cook_method": "oven",
    "prep_time_minutes": 35,
    "servings": 3,
    "notes": "Blend everything completely smooth. Cooking time varies based on ramekin size — check with a toothpick starting at 20 minutes. Makes 2-3 ramekins. Top with cinnamon, honey, or fresh fruit.",
    "ingredients": [
      { "quantity": 1, "unit": "", "name": "apple, cored and peeled" },
      { "quantity": 8, "unit": "oz", "name": "cottage cheese" },
      { "quantity": 1, "unit": "large", "name": "egg" },
      { "quantity": 0.33, "unit": "cup", "name": "sweetener of choice (allulose works great)" },
      { "quantity": 0.5, "unit": "tsp", "name": "vanilla extract" }
    ],
    "instructions": [
      "Preheat oven to 350°F.",
      "Add apple, cottage cheese, egg, sweetener, and vanilla to a blender.",
      "Blend until completely smooth.",
      "Pour into 2-3 greased ramekins.",
      "Bake for 20-30 minutes until a toothpick comes out clean.",
      "Add your favorite toppings and serve."
    ]
  },
  {
    "title": "Homemade Baguettes",
    "description": "Overnight no-knead baguettes with a crispy crust and airy crumb — just four ingredients and minimal effort",
    "category": "side",
    "cook_method": "oven",
    "prep_time_minutes": 50,
    "servings": 4,
    "notes": "The dough needs to proof overnight — plan ahead. Flour the surface and dough very generously before shaping. Do not press the air out when forming the baguettes — the bubbles are what give them their texture. Makes 4 baguettes. Bake at a very high heat for a proper crust.",
    "ingredients": [
      { "quantity": 6, "unit": "cups", "name": "bread flour" },
      { "quantity": 2, "unit": "tsp", "name": "salt" },
      { "quantity": 0.75, "unit": "tsp", "name": "instant yeast" },
      { "quantity": 3.125, "unit": "cups", "name": "room temperature water (3 cups + 2 tbsp)" }
    ],
    "instructions": [
      "Combine bread flour, salt, instant yeast, and water in a large bowl.",
      "Mix until completely combined into a shaggy dough.",
      "Cover and leave at room temperature overnight to proof.",
      "Once proofed, heavily flour a work surface and pour out the dough.",
      "Flour the top of the dough generously.",
      "Shape into an elongated oval and cut into 4 sections.",
      "Line a baking sheet with parchment paper.",
      "Gently pull each section apart slightly to form a baguette shape — do not press out the air.",
      "Preheat oven to 464°F (240°C).",
      "Bake for 25 minutes until deep golden brown and crispy."
    ]
  },
  {
    "title": "Immune Support Gummy Bears",
    "description": "Bone broth gummies packed with ginger, turmeric, lemon, and honey — a kid-friendly immune support snack",
    "category": "snack",
    "cook_method": "stove",
    "prep_time_minutes": 20,
    "servings": 12,
    "notes": "Use any frozen fruit — berries work great for flavor and color. Refrigerate until fully solid before unmolding. Store in an airtight container in the fridge.",
    "ingredients": [
      { "quantity": 1, "unit": "cup", "name": "frozen fruit" },
      { "quantity": 2, "unit": "", "name": "lemons, juiced" },
      { "quantity": 1, "unit": "tbsp", "name": "honey" },
      { "quantity": 0.5, "unit": "tbsp", "name": "fresh ginger, grated" },
      { "quantity": 0.25, "unit": "tsp", "name": "turmeric" },
      { "quantity": 1, "unit": "cup", "name": "bone broth" },
      { "quantity": 1, "unit": "packet", "name": "gelatin powder" }
    ],
    "instructions": [
      "Add frozen fruit, lemon juice, honey, ginger, and turmeric to a blender and blend until smooth.",
      "Pour mixture into a saucepan and add bone broth.",
      "Bring to a gentle simmer over medium heat.",
      "Whisk in gelatin powder until fully dissolved.",
      "Pour into gummy bear molds or a lined tray.",
      "Refrigerate until fully solid.",
      "Remove from molds and store in an airtight container in the fridge."
    ]
  },
  {
    "title": "Sheet Pan Cottage Cheese Pancakes",
    "description": "Blended banana and cottage cheese pancakes baked on a sheet pan — great for meal prep and grab-and-go mornings",
    "category": "main",
    "protein_source": "eggs",
    "cook_method": "oven",
    "prep_time_minutes": 35,
    "servings": 6,
    "notes": "Use a 13x9 inch pan lined with parchment and sprayed with coconut or avocado oil. Blend completely smooth before pouring. Chocolate chips on top are optional but great for kids. Makes a full week of grab-and-go breakfasts. Optional: add a scoop of protein powder to the batter.",
    "ingredients": [
      { "quantity": 4, "unit": "", "name": "bananas" },
      { "quantity": 6, "unit": "", "name": "eggs" },
      { "quantity": 2, "unit": "cups", "name": "cottage cheese" },
      { "quantity": 2.5, "unit": "cups", "name": "oats" },
      { "quantity": 1.5, "unit": "tsp", "name": "baking powder" },
      { "quantity": 3, "unit": "tbsp", "name": "chia seeds" },
      { "quantity": 1, "unit": "scoop", "name": "protein powder (optional)" },
      { "quantity": 0.5, "unit": "cup", "name": "chocolate chips (optional)" }
    ],
    "instructions": [
      "Preheat oven to 350°F.",
      "Add bananas, eggs, cottage cheese, oats, baking powder, chia seeds, and protein powder if using to a blender.",
      "Blend on high until completely smooth.",
      "Line a 13x9 inch baking tray with parchment paper and spray with coconut or avocado oil.",
      "Pour batter into the pan and spread evenly.",
      "Top with chocolate chips if using.",
      "Bake for 25-30 minutes until set and golden.",
      "Let cool then slice into portions and store in the fridge for the week."
    ]
  },
  {
    "title": "One-Ingredient Parmesan Cheetos",
    "description": "Diced parmesan microwaved on parchment until crispy and puffed — a one-ingredient chip that tastes like Cheetos",
    "category": "snack",
    "prep_time_minutes": 5,
    "servings": 2,
    "notes": "Cut the hard rind ends off the parmesan block before dicing — they won't puff properly. Dice into small even pieces for consistent results. Watch closely as microwaves vary — start checking at 75 seconds. They crisp up more as they cool.",
    "ingredients": [
      { "quantity": 4, "unit": "oz", "name": "parmesan block, rind removed and diced small" }
    ],
    "instructions": [
      "Cut the hard ends off the parmesan block and discard.",
      "Dice parmesan into small even pieces.",
      "Lay pieces on a parchment-lined plate in a single layer.",
      "Microwave for 90 seconds until puffed and golden.",
      "Let cool for a minute — they will crisp up as they rest."
    ]
  },
  {
    "title": "Savory Chicken Donuts",
    "description": "Seasoned ground chicken mixed with parmesan and hot sauce, shaped into donuts, coated in parmesan and air fried until crispy",
    "category": "main",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 25,
    "servings": 4,
    "notes": "Ground turkey works just as well as chicken. Use lite parmesan if available. Reheat leftovers in the air fryer. Serve with your favorite dipping sauce — a clean chicken sauce works great.",
    "ingredients": [
      { "quantity": 1, "unit": "lb", "name": "ground chicken (or ground turkey)" },
      { "quantity": 0.5, "unit": "cup", "name": "parmesan cheese, grated (lite if possible)" },
      { "quantity": 1, "unit": "tsp", "name": "black pepper" },
      { "quantity": 1, "unit": "tsp", "name": "garlic powder" },
      { "quantity": 1, "unit": "tsp", "name": "paprika" },
      { "quantity": 1, "unit": "tsp", "name": "onion powder" },
      { "quantity": 2, "unit": "large", "name": "eggs" },
      { "quantity": 0.25, "unit": "cup", "name": "Frank's Red Hot sauce" },
      { "quantity": 2, "unit": "tsp", "name": "parmesan per donut, for coating" }
    ],
    "instructions": [
      "Combine ground chicken, parmesan, pepper, garlic powder, paprika, onion powder, eggs, and hot sauce in a bowl and mix well.",
      "Shape mixture into donut shapes.",
      "Coat both sides of each donut with additional parmesan.",
      "Spray air fryer basket with non-stick spray.",
      "Air fry at 400°F for 13-15 minutes until golden and crispy.",
      "Serve with dipping sauce of choice."
    ]
  },
  {
    "title": "Crispy Pizza Balls",
    "description": "Pepperoni, cream cheese, and mozzarella rolled into balls, coated in egg wash and parmesan, and air fried until golden",
    "category": "snack",
    "protein_source": "pork",
    "cook_method": "oven",
    "prep_time_minutes": 20,
    "servings": 2,
    "notes": "Makes 4-6 balls. Chill the mixture for 10-15 minutes before rolling if it feels too soft to shape. Serve with marinara for dipping.",
    "ingredients": [
      { "quantity": 6, "unit": "slices", "name": "pepperoni, finely chopped" },
      { "quantity": 0.25, "unit": "cup", "name": "mozzarella, shredded" },
      { "quantity": 2, "unit": "oz", "name": "cream cheese, softened" },
      { "quantity": 0.25, "unit": "cup", "name": "parmesan, grated (for coating)" },
      { "quantity": 1, "unit": "large", "name": "egg, beaten (for egg wash)" },
      { "quantity": 1, "unit": "pinch", "name": "Italian seasoning to taste" }
    ],
    "instructions": [
      "Finely chop the pepperoni slices.",
      "Mix chopped pepperoni, cream cheese, mozzarella, and Italian seasoning until well combined.",
      "Roll mixture into 4-6 balls.",
      "Dip each ball in egg wash then roll in grated parmesan to coat.",
      "Air fry at 400°F for 6-8 minutes until golden and crispy."
    ]
  },
  {
    "title": "Toddler Wake-Up Muffins",
    "description": "Peanut butter and cottage cheese muffins with chocolate chips — a balanced protein, fat, and carb snack designed for little ones",
    "category": "snack",
    "protein_source": "eggs",
    "cook_method": "oven",
    "prep_time_minutes": 35,
    "servings": 12,
    "notes": "Do not overmix once dry ingredients are added — mix just until combined for the best texture. Fill liners completely full. Coconut oil, avocado oil, olive oil, or butter all work equally well. Store in an airtight container for up to 5 days.",
    "ingredients": [
      { "quantity": 0.5, "unit": "cup", "name": "coconut oil, melted (or avocado oil, olive oil, or butter)" },
      { "quantity": 0.33, "unit": "cup", "name": "maple syrup" },
      { "quantity": 0.5, "unit": "cup", "name": "peanut butter" },
      { "quantity": 1, "unit": "tsp", "name": "vanilla extract" },
      { "quantity": 1, "unit": "cup", "name": "plain cottage cheese" },
      { "quantity": 0.25, "unit": "cup", "name": "Greek yogurt" },
      { "quantity": 2, "unit": "", "name": "eggs" },
      { "quantity": 1.5, "unit": "cups", "name": "all-purpose flour" },
      { "quantity": 1, "unit": "tsp", "name": "baking soda" },
      { "quantity": 0.25, "unit": "tsp", "name": "salt" },
      { "quantity": 0.75, "unit": "cup", "name": "chocolate chips" }
    ],
    "instructions": [
      "Preheat oven to 375°F and line a muffin tin with liners.",
      "In a large bowl, whisk together melted coconut oil, maple syrup, peanut butter, vanilla, and eggs until well blended.",
      "Whisk in cottage cheese and Greek yogurt.",
      "In a separate bowl, mix flour, baking soda, and salt, then stir in chocolate chips.",
      "Add dry ingredients to wet ingredients and fold with a spatula until just combined — do not overmix.",
      "Scoop batter into liners, filling each completely.",
      "Bake for 23-25 minutes until a toothpick inserted in the center comes out clean.",
      "Let cool before serving."
    ]
  },
  {
    "title": "Zero Carb Chicken Bread",
    "description": "Ground chicken blended with parmesan and eggs, baked in a loaf pan — a zero carb bread substitute with a surprisingly bread-like texture",
    "category": "side",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 50,
    "servings": 8,
    "notes": "Let the cooked chicken cool completely before blending or it will scramble the eggs. Season generously — garlic powder, onion powder, and Italian seasoning all work great. Slice and use like regular bread for sandwiches or toast.",
    "ingredients": [
      { "quantity": 1, "unit": "lb", "name": "ground chicken breast" },
      { "quantity": 1, "unit": "tbsp", "name": "oil" },
      { "quantity": 1, "unit": "tsp", "name": "salt" },
      { "quantity": 0.5, "unit": "tsp", "name": "black pepper" },
      { "quantity": 0.5, "unit": "cup", "name": "parmesan, grated" },
      { "quantity": 5, "unit": "", "name": "eggs" },
      { "quantity": 2, "unit": "tsp", "name": "baking powder" },
      { "quantity": 1, "unit": "pinch", "name": "seasonings of choice (garlic powder, Italian seasoning, etc.)" }
    ],
    "instructions": [
      "Cook ground chicken in oil over medium heat, seasoning with salt and pepper, until fully cooked.",
      "Let chicken cool completely.",
      "Add cooled chicken, parmesan, eggs, baking powder, and any additional seasonings to a blender.",
      "Blend until smooth.",
      "Pour into a parchment-lined and greased loaf pan.",
      "Bake at 370°F for 30-35 minutes until set and golden on top.",
      "Let cool before slicing."
    ]
  },
  {
    "title": "Banana Donut Holes",
    "description": "Three-ingredient almond flour and banana donut holes air fried and tossed in cinnamon sweetener — low carb and naturally gluten free",
    "category": "snack",
    "cook_method": "oven",
    "prep_time_minutes": 20,
    "servings": 2,
    "notes": "Makes 10 balls. Use a parchment liner in the air fryer so they don't stick. For a keto version, swap the banana for 1/2 cup plain Greek yogurt. Toss immediately in cinnamon sweetener while still warm for best coating.",
    "ingredients": [
      { "quantity": 1, "unit": "large", "name": "banana, fully mashed" },
      { "quantity": 1, "unit": "cup", "name": "almond flour" },
      { "quantity": 2, "unit": "tsp", "name": "baking powder" },
      { "quantity": 0.25, "unit": "cup", "name": "sweetener of choice (allulose, stevia, or monk fruit) — optional" },
      { "quantity": 2, "unit": "tsp", "name": "cinnamon — optional" },
      { "quantity": 1, "unit": "pinch", "name": "extra sweetener and cinnamon for tossing" }
    ],
    "instructions": [
      "Combine almond flour, baking powder, cinnamon, and sweetener in a bowl.",
      "Mash banana completely and mix into the flour mixture until a dough forms.",
      "Roll into 10 even balls.",
      "Place on a parchment liner in the air fryer and spray each ball with oil.",
      "Air fry at 350°F for 6-8 minutes until golden.",
      "Remove and immediately toss in a mix of cinnamon and sweetener.",
      "Serve warm."
    ]
  },
  {
    "title": "Homemade Ketchup",
    "description": "Clean homemade ketchup made with tomato paste, maple syrup, and vinegar — no added sugar or preservatives",
    "category": "sauce",
    "cook_method": "stove",
    "prep_time_minutes": 15,
    "servings": 8,
    "notes": "Use tomato paste with no added salt for best flavor control. Whisk constantly once it starts simmering — it will stick and pop if left unattended. Tastes best after chilling overnight as the flavors deepen. Store in a glass container in the fridge.",
    "ingredients": [
      { "quantity": 0.5, "unit": "cup", "name": "tomato paste, no added salt" },
      { "quantity": 0.5, "unit": "cup", "name": "water" },
      { "quantity": 1.33, "unit": "tbsp", "name": "distilled white vinegar (1 tbsp + 1 tsp)" },
      { "quantity": 1, "unit": "tbsp", "name": "maple syrup" },
      { "quantity": 0.5, "unit": "tsp", "name": "garlic powder" },
      { "quantity": 0.5, "unit": "tsp", "name": "onion powder" },
      { "quantity": 0.5, "unit": "tsp", "name": "salt" }
    ],
    "instructions": [
      "Add all ingredients to a small saucepan and whisk together until smooth and fully combined.",
      "Place over medium heat and bring to a simmer.",
      "Once bubbling around the edges, whisk constantly for 5 minutes — do not stop stirring or it will stick and pop.",
      "Pour into a glass container and let cool.",
      "Refrigerate for a few hours or overnight before serving."
    ]
  },
  {
    "title": "Homemade Buttermilk Ranch",
    "description": "High-protein Greek yogurt ranch blended smooth with buttermilk, sour cream, lemon, and fresh herbs",
    "category": "sauce",
    "prep_time_minutes": 5,
    "servings": 8,
    "notes": "Tweak seasoning amounts to taste. For extra ranch flavor, add 1 tbsp ranch powder. For more protein, stir in a scoop of unflavored whey protein. Stores well in the fridge for up to a week in a glass jar.",
    "ingredients": [
      { "quantity": 1, "unit": "cup", "name": "fat-free plain Greek yogurt (225g)" },
      { "quantity": 0.25, "unit": "cup", "name": "low-fat sour cream (60g)" },
      { "quantity": 2, "unit": "tbsp", "name": "low-fat buttermilk (30ml)" },
      { "quantity": 1, "unit": "tbsp", "name": "lemon juice" },
      { "quantity": 0.5, "unit": "tsp", "name": "dried chives" },
      { "quantity": 0.5, "unit": "tsp", "name": "dried parsley" },
      { "quantity": 0.5, "unit": "tsp", "name": "dried dill" },
      { "quantity": 0.5, "unit": "tsp", "name": "minced garlic" },
      { "quantity": 0.5, "unit": "tsp", "name": "onion powder" },
      { "quantity": 0.25, "unit": "tsp", "name": "salt" },
      { "quantity": 0.25, "unit": "tsp", "name": "black pepper" }
    ],
    "instructions": [
      "Add all ingredients to a food processor or blender.",
      "Blend until smooth.",
      "Taste and adjust seasonings as desired.",
      "Store in a glass jar in the fridge."
    ]
  },
  {
    "title": "Carnivore Empanadas",
    "description": "Melted mozzarella shells filled with seasoned ground beef and cream cheese, folded and baked until sealed — served with marinara",
    "category": "snack",
    "protein_source": "beef",
    "cook_method": "oven",
    "prep_time_minutes": 25,
    "servings": 2,
    "notes": "Spread each mozzarella portion thin and even for the best flexible shell. Work quickly when folding — the cheese cools fast and will crack if you wait too long. Sour cream works just as well as cream cheese in the filling. Serve with marinara for dipping.",
    "ingredients": [
      { "quantity": 4, "unit": "oz", "name": "whole milk mozzarella, shredded (1 oz per empanada)" },
      { "quantity": 0.5, "unit": "lb", "name": "ground beef" },
      { "quantity": 2, "unit": "tbsp", "name": "cream cheese or sour cream" },
      { "quantity": 1, "unit": "pinch", "name": "seasoning of choice (cumin, garlic powder, salt, pepper)" },
      { "quantity": 0.25, "unit": "cup", "name": "marinara for serving (optional)" }
    ],
    "instructions": [
      "Preheat oven to 350°F.",
      "Spread 1 oz of shredded mozzarella per empanada into thin circles on a parchment-lined baking sheet.",
      "Bake for 5 minutes until melted and just starting to set.",
      "Meanwhile, saute ground beef with seasoning of choice until fully cooked.",
      "Mix cooked beef with cream cheese or sour cream until combined.",
      "Remove mozzarella from oven and quickly spoon beef filling onto one half of each circle.",
      "Fold the mozzarella over the filling and press edges to seal.",
      "Return to oven for 2 more minutes to seal.",
      "Serve immediately with marinara."
    ]
  },
  {
    "title": "Raspberry Baked Yogurt",
    "description": "Creamy baked Greek yogurt with eggs and frozen raspberries — high protein, probiotic-rich, and works warm or chilled",
    "category": "snack",
    "protein_source": "eggs",
    "cook_method": "oven",
    "prep_time_minutes": 40,
    "servings": 4,
    "notes": "Do not overbake — pull it when just firm in the center as it will continue to set as it cools. Works great warm straight from the oven or chilled from the fridge the next day. Store covered in the fridge for up to 4 days.",
    "ingredients": [
      { "quantity": 4, "unit": "", "name": "eggs, lightly beaten" },
      { "quantity": 1, "unit": "cup", "name": "Greek yogurt" },
      { "quantity": 1, "unit": "tbsp", "name": "cornstarch" },
      { "quantity": 3, "unit": "tbsp", "name": "agave syrup" },
      { "quantity": 1, "unit": "cup", "name": "frozen raspberries" }
    ],
    "instructions": [
      "Preheat oven to 320°F (160°C).",
      "Add eggs, Greek yogurt, cornstarch, and agave syrup to a mixing bowl and whisk until well combined.",
      "Fold in frozen raspberries.",
      "Pour mixture into a greased baking dish.",
      "Bake for 25-30 minutes until firm in the center.",
      "Serve warm or refrigerate and enjoy chilled."
    ]
  },
  {
    "title": "Flourless French Toast",
    "description": "Blended eggs, cream cheese, and butter baked in a pan until puffed and golden — a fluffy flourless French toast with zero carbs",
    "category": "main",
    "protein_source": "eggs",
    "cook_method": "oven",
    "prep_time_minutes": 40,
    "servings": 4,
    "notes": "It will puff up dramatically in the oven and then deflate as it cools — that's expected. Let it fully deflate before slicing. Top with cinnamon, whipped cream, fresh berries, nuts, honey, or maple syrup. Use an 8x8 inch pan.",
    "ingredients": [
      { "quantity": 4, "unit": "", "name": "eggs" },
      { "quantity": 4, "unit": "oz", "name": "cream cheese, softened" },
      { "quantity": 4, "unit": "oz", "name": "butter, melted" },
      { "quantity": 1, "unit": "dash", "name": "cinnamon (optional)" },
      { "quantity": 1, "unit": "dash", "name": "vanilla extract (optional)" }
    ],
    "instructions": [
      "Preheat oven to 350°F.",
      "Add eggs, cream cheese, melted butter, cinnamon, and vanilla to a blender.",
      "Blend until completely smooth.",
      "Pour into a greased or parchment-lined 8x8 inch pan.",
      "Bake for 30 minutes until puffed and golden.",
      "Allow to fully deflate before slicing.",
      "Serve with cinnamon, whipped cream, berries, nuts, honey, or maple syrup."
    ]
  },
  {
    "title": "Zach's Chewy Chocolate Chip Cookies",
    "description": "Brown butter-style chewy chocolate chip cookies made with bread flour and maple syrup for extra chew and depth — bakery quality at home",
    "category": "snack",
    "cook_method": "oven",
    "prep_time_minutes": 75,
    "servings": 18,
    "notes": "Bread flour is key to the chewy texture — do not substitute all-purpose. Chilling the dough for 45-60 minutes is important and should not be skipped. Pull them when the centers still look slightly underdone — they finish cooking on the pan. Rest on the baking sheet for 5 minutes before moving. Top with flaky sea salt right out of the oven for the best result.",
    "ingredients": [
      { "quantity": 280, "unit": "g", "name": "bread flour (about 2 1/4 cups)" },
      { "quantity": 1, "unit": "tsp", "name": "baking soda" },
      { "quantity": 1, "unit": "tsp", "name": "cornstarch" },
      { "quantity": 0.5, "unit": "tsp", "name": "salt" },
      { "quantity": 170, "unit": "g", "name": "unsalted butter, melted and slightly cooled (3/4 cup)" },
      { "quantity": 200, "unit": "g", "name": "granulated sugar (1 cup)" },
      { "quantity": 2, "unit": "tbsp", "name": "pure maple syrup" },
      { "quantity": 1, "unit": "large", "name": "egg" },
      { "quantity": 1, "unit": "", "name": "egg yolk" },
      { "quantity": 2, "unit": "tsp", "name": "vanilla extract" },
      { "quantity": 1.5, "unit": "cups", "name": "semi-sweet chocolate chips" },
      { "quantity": 1, "unit": "pinch", "name": "flaky sea salt for topping (optional)" }
    ],
    "instructions": [
      "Preheat oven to 350°F and line a baking sheet with parchment paper.",
      "Whisk together bread flour, baking soda, cornstarch, and salt in a bowl and set aside.",
      "In a large bowl, whisk melted butter and sugar together for 1-2 minutes until glossy.",
      "Add maple syrup, egg, egg yolk, and vanilla and mix until smooth.",
      "Fold in dry ingredients gently until just combined.",
      "Stir in chocolate chips.",
      "Chill dough in the fridge for 45-60 minutes.",
      "Scoop into 2-tablespoon balls and place on prepared baking sheet.",
      "Bake for 9-11 minutes until edges are golden and centers look slightly underdone.",
      "Sprinkle with flaky sea salt if using.",
      "Rest on the pan for 5 minutes before transferring."
    ]
  },
  {
    "title": "Cuisinart Cinnamon Raisin Bread",
    "description": "Classic cinnamon raisin sandwich loaf made in a bread machine — soft, lightly sweet, and perfect for toasting",
    "category": "side",
    "cook_method": "oven",
    "prep_time_minutes": 15,
    "servings": 12,
    "notes": "Ingredient order matters for bread machines — always add liquids first, then flour, then yeast on top. Do not let the yeast touch the liquid before the machine starts. Add raisins only when the machine beeps for mix-ins or they will get shredded by the paddle. Cool the loaf for at least 30 minutes before slicing or it will be gummy inside. Settings: Basic/White program, 1.5 lb loaf, light crust.",
    "ingredients": [
      { "quantity": 1.125, "unit": "cups", "name": "warm milk (1 cup + 2 tbsp)" },
      { "quantity": 3, "unit": "tbsp", "name": "unsalted butter, softened" },
      { "quantity": 3, "unit": "cups", "name": "bread flour" },
      { "quantity": 3, "unit": "tbsp", "name": "sugar" },
      { "quantity": 1.5, "unit": "tsp", "name": "cinnamon" },
      { "quantity": 1.25, "unit": "tsp", "name": "salt" },
      { "quantity": 1.5, "unit": "tsp", "name": "active dry yeast" },
      { "quantity": 0.75, "unit": "cup", "name": "raisins (added at mix-in beep)" }
    ],
    "instructions": [
      "Add ingredients to the bread machine pan in this order: warm milk, butter, bread flour, sugar, cinnamon, salt, then yeast sprinkled on top.",
      "Place pan in the bread machine.",
      "Select Basic/White program, 1.5 lb loaf size, and light crust.",
      "When the machine beeps for add-ins, add the raisins.",
      "Let the machine complete its full cycle.",
      "Remove loaf and cool on a wire rack for at least 30 minutes before slicing."
    ]
  },
  {
    "title": "Cuisinart White Sandwich Bread",
    "description": "Soft, classic white sandwich bread made in a bread machine with just 6 ingredients — perfect for everyday slicing and toasting",
    "category": "side",
    "cook_method": "oven",
    "prep_time_minutes": 15,
    "servings": 12,
    "notes": "Add ingredients in the exact order listed — liquids first, yeast last on top of the dry ingredients. Do not let yeast touch the liquid before the cycle starts. Light crust setting gives the softest sandwich-style exterior. Cool for at least 25-30 minutes before slicing or the inside will be gummy. Settings: Basic/White program, 1.5 lb loaf, light crust.",
    "ingredients": [
      { "quantity": 1.125, "unit": "cups", "name": "warm milk, 100-105°F (1 cup + 2 tbsp)" },
      { "quantity": 3, "unit": "tbsp", "name": "unsalted butter, softened" },
      { "quantity": 3, "unit": "cups", "name": "bread flour" },
      { "quantity": 2, "unit": "tbsp", "name": "sugar" },
      { "quantity": 1.25, "unit": "tsp", "name": "salt" },
      { "quantity": 1.5, "unit": "tsp", "name": "active dry yeast" }
    ],
    "instructions": [
      "Add ingredients to the bread machine pan in this order: warm milk, butter, bread flour, sugar, salt, then yeast sprinkled on top.",
      "Place pan in the machine and close the lid.",
      "Select Basic/White program, 1.5 lb loaf size, and light crust.",
      "Press Start and let the machine complete its full cycle.",
      "Remove loaf and cool on a wire rack for 25-30 minutes before slicing."
    ]
  },
  {
    "title": "Keto Pizza Rings",
    "description": "Mozzarella and pepperoni baked in a donut pan over onion rings — a crispy, cheesy, zero-dough pizza bite",
    "category": "snack",
    "protein_source": "pork",
    "cook_method": "oven",
    "prep_time_minutes": 30,
    "servings": 6,
    "notes": "Use a donut pan for the ring shape — a muffin tin works too for pizza cups. Let cool for a few minutes before removing or they will fall apart. The onion ring acts as the structure so slice them thick enough to hold their shape.",
    "ingredients": [
      { "quantity": 2, "unit": "cups", "name": "mozzarella, shredded" },
      { "quantity": 1, "unit": "medium", "name": "onion, sliced into rings" },
      { "quantity": 1, "unit": "pinch", "name": "Italian seasoning to taste" },
      { "quantity": 0.5, "unit": "cup", "name": "mini pepperoni" },
      { "quantity": 1, "unit": "", "name": "cooking spray" }
    ],
    "instructions": [
      "Preheat oven to 400°F and grease a donut pan with cooking spray.",
      "Layer the bottom of each cavity with mozzarella.",
      "Place an onion ring on top of the cheese in each cavity.",
      "Sprinkle with Italian seasoning and add mini pepperoni.",
      "Top with another layer of mozzarella.",
      "Bake for 20 minutes until golden and bubbly.",
      "Let cool for a few minutes before removing from the pan."
    ]
  },
  {
    "title": "Raspberry Cheesecake Swiss Rolls",
    "description": "Flattened bread spread with cream cheese and mashed raspberries, rolled up, dipped in egg, and pan fried in coconut oil until golden",
    "category": "snack",
    "protein_source": "eggs",
    "cook_method": "stove",
    "prep_time_minutes": 15,
    "servings": 1,
    "notes": "Remove the crusts before rolling — it makes the bread much easier to flatten and roll tightly. Spread cream cheese nearly to the edges but leave a small border. Only spread raspberries halfway so the filling stays inside when rolled. Turn frequently in the pan to get all sides golden.",
    "ingredients": [
      { "quantity": 1, "unit": "slice", "name": "bread, crusts removed" },
      { "quantity": 2, "unit": "tsp", "name": "cream cheese" },
      { "quantity": 5, "unit": "", "name": "fresh raspberries, mashed" },
      { "quantity": 1, "unit": "", "name": "egg, beaten" },
      { "quantity": 0.5, "unit": "tsp", "name": "vanilla extract (optional, mixed into egg)" },
      { "quantity": 1, "unit": "tbsp", "name": "coconut oil for frying" }
    ],
    "instructions": [
      "Remove crusts from bread and flatten with a rolling pin.",
      "Spread cream cheese across nearly the entire surface.",
      "Mash raspberries and spread over the cream cheese on the bottom half only.",
      "Roll up tightly.",
      "Mix vanilla into beaten egg if using.",
      "Dip the roll in egg wash on all sides.",
      "Heat coconut oil in a small pan over medium heat.",
      "Fry the roll for a few minutes, turning on all sides, until golden all around.",
      "Serve immediately."
    ]
  },
  {
    "title": "High-Protein Bagel Bites",
    "description": "Three-ingredient almond flour and Greek yogurt dough rolled into balls, coated in everything bagel seasoning, and air fried until golden",
    "category": "snack",
    "protein_source": "yogurt",
    "cook_method": "oven",
    "prep_time_minutes": 20,
    "servings": 3,
    "notes": "If the dough feels too sticky, keep adding almond flour a little at a time — up to an extra 1/4 cup — until it holds its shape when rolled. Spray generously with oil before air frying for the best golden crust. Serve with cream cheese for dipping.",
    "ingredients": [
      { "quantity": 1, "unit": "cup", "name": "almond flour (plus up to 1/4 cup extra if needed)" },
      { "quantity": 0.5, "unit": "cup", "name": "Greek yogurt" },
      { "quantity": 0.5, "unit": "tsp", "name": "baking powder" },
      { "quantity": 2, "unit": "tbsp", "name": "everything bagel seasoning" },
      { "quantity": 1, "unit": "", "name": "cooking spray" },
      { "quantity": 2, "unit": "oz", "name": "cream cheese for serving" }
    ],
    "instructions": [
      "Mix almond flour, Greek yogurt, and baking powder together until a dough forms.",
      "Knead for a couple of minutes until smooth — if the dough is too sticky, add more almond flour a little at a time until firm.",
      "Roll into 1 tablespoon sized balls.",
      "Spray each ball with oil and roll in everything bagel seasoning to coat.",
      "Air fry at 350°F for 10-12 minutes until golden.",
      "Serve with cream cheese."
    ]
  },
  {
    "title": "Cottage Cheese Toast",
    "description": "Creamy cottage cheese piled on toast with fresh fruit and honey, warmed in the air fryer until just melty",
    "category": "snack",
    "protein_source": "yogurt",
    "cook_method": "oven",
    "prep_time_minutes": 10,
    "servings": 1,
    "notes": "Use whatever fruit you have on hand — berries, sliced banana, peaches, or strawberries all work great. The air fryer warms the cottage cheese just enough to get slightly creamy without drying it out.",
    "ingredients": [
      { "quantity": 2, "unit": "slices", "name": "bread, toasted" },
      { "quantity": 0.75, "unit": "cup", "name": "cottage cheese" },
      { "quantity": 0.5, "unit": "cup", "name": "fresh fruit of choice" },
      { "quantity": 1, "unit": "drizzle", "name": "honey to taste" }
    ],
    "instructions": [
      "Toast bread to your liking.",
      "Spread cottage cheese generously over each slice.",
      "Top with fruit of choice.",
      "Drizzle with honey.",
      "Air fry at 375°F for 5 minutes.",
      "Serve immediately."
    ]
  },
  {
    "title": "Ham & Broccoli Alfredo",
    "description": "Ham sliced into noodle strips baked with broccoli, Alfredo sauce, and mozzarella — a high-protein no-pasta Alfredo",
    "category": "main",
    "protein_source": "pork",
    "cook_method": "oven",
    "prep_time_minutes": 30,
    "servings": 2,
    "notes": "Slice the ham into thin strips to mimic noodles. For extra tender broccoli, use steamed florets — fresh works too but will have a bit more bite. Top with parmesan right after pulling from the oven.",
    "ingredients": [
      { "quantity": 5, "unit": "slices", "name": "deli ham, sliced into strips" },
      { "quantity": 0.25, "unit": "cup", "name": "Alfredo sauce" },
      { "quantity": 0.5, "unit": "cup", "name": "broccoli florets (steamed or fresh)" },
      { "quantity": 0.5, "unit": "cup", "name": "mozzarella, shredded" },
      { "quantity": 1, "unit": "pinch", "name": "Italian seasoning to taste" },
      { "quantity": 2, "unit": "tbsp", "name": "parmesan, grated (for topping)" }
    ],
    "instructions": [
      "Preheat oven to 350°F.",
      "Slice ham into thin strips to resemble noodles.",
      "Add ham strips, Alfredo sauce, broccoli, mozzarella, and Italian seasoning to a small baking dish and toss to combine.",
      "Bake for 20-25 minutes until bubbly and golden.",
      "Top with grated parmesan and serve."
    ]
  },
  {
    "title": "One-Ingredient Cheez-Its",
    "description": "Sliced cheese cut into squares and baked low and slow until perfectly crispy — a clean one-ingredient chip with zero additives",
    "category": "snack",
    "cook_method": "oven",
    "prep_time_minutes": 35,
    "servings": 2,
    "notes": "Any sliced cheese works — cheddar gives the most authentic Cheez-It flavor. Cut squares as evenly as possible for consistent baking. The hole in the center is traditional but also helps them crisp evenly. They firm up more as they cool — don't pull them too early. Watch closely after 25 minutes as thickness and cheese type affects timing.",
    "ingredients": [
      { "quantity": 6, "unit": "slices", "name": "cheese of choice (cheddar recommended)" },
      { "quantity": 1, "unit": "pinch", "name": "salt" }
    ],
    "instructions": [
      "Preheat oven to 275°F.",
      "Cut each cheese slice into small squares.",
      "Use a toothpick or skewer to poke a small hole in the center of each square.",
      "Arrange on a parchment-lined baking sheet and sprinkle lightly with salt.",
      "Bake for 25-30 minutes until golden and crispy.",
      "Let cool completely before serving — they crisp up further as they cool."
    ]
  },
  {
    "title": "2-Ingredient Sourdough Loaf",
    "description": "Yeast-free, sugar-free sourdough made with just kefir and self-rising flour — rested for 2 hours then baked until golden",
    "category": "side",
    "cook_method": "oven",
    "prep_time_minutes": 170,
    "servings": 8,
    "notes": "Gloves are recommended when mixing — the dough is sticky. No kneading needed. To make your own self-rising flour, add 3 tsp baking powder and 1/2 tsp salt to 2 cups of all-purpose flour before mixing in the kefir. The 2-hour rest is what gives it the sourdough-style flavor and texture.",
    "ingredients": [
      { "quantity": 2, "unit": "cups", "name": "self-rising flour (see notes to make your own)" },
      { "quantity": 1.25, "unit": "cups", "name": "kefir" }
    ],
    "instructions": [
      "Mix flour and kefir together until a sticky dough forms — gloves recommended.",
      "Shape into a ball and place in a bowl.",
      "Cover with a cloth and rest at room temperature for 2 hours.",
      "Preheat oven to 350°F.",
      "Place dough on a parchment-lined baking sheet.",
      "Bake for 45 minutes until deep golden brown.",
      "Let cool before slicing."
    ]
  },
  {
    "title": "Zero Carb Chicken Crust Mexican Pizza",
    "description": "Canned chicken crust baked crispy and topped with enchilada sauce, queso, Mexican cheese, jalapeños, olives, and onion",
    "category": "main",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 30,
    "servings": 2,
    "notes": "Squeeze as much moisture out of the canned chicken as possible — excess moisture prevents the crust from crisping. Shape the crust thin and even for the best texture. Bake the crust fully before adding toppings or it will get soggy.",
    "ingredients": [
      { "quantity": 12.5, "unit": "oz", "name": "canned chicken, drained and squeezed dry" },
      { "quantity": 0.25, "unit": "cup", "name": "parmesan, grated" },
      { "quantity": 1, "unit": "", "name": "egg" },
      { "quantity": 1, "unit": "tbsp", "name": "taco seasoning" },
      { "quantity": 3, "unit": "tbsp", "name": "enchilada sauce" },
      { "quantity": 3, "unit": "tbsp", "name": "queso or cheese dip" },
      { "quantity": 0.5, "unit": "cup", "name": "Mexican blend shredded cheese" },
      { "quantity": 2, "unit": "tbsp", "name": "jalapeños, sliced" },
      { "quantity": 2, "unit": "tbsp", "name": "black olives, sliced" },
      { "quantity": 2, "unit": "tbsp", "name": "onion, sliced" }
    ],
    "instructions": [
      "Preheat oven to 450°F.",
      "Drain canned chicken and squeeze out as much moisture as possible.",
      "Mix chicken, parmesan, egg, and taco seasoning until well combined.",
      "Shape into a thin even crust on a parchment-lined baking sheet.",
      "Bake for 10-12 minutes until golden and firm.",
      "Remove from oven and spread enchilada sauce and queso over the crust.",
      "Top with shredded cheese, jalapeños, olives, and onion.",
      "Return to oven for 5-10 minutes until cheese is melted and bubbly.",
      "Slice and serve."
    ]
  },
  {
    "title": "Leftover Pasta Chips",
    "description": "Crispy air fried penne tossed in avocado oil and Italian seasonings — a great use for leftover pasta",
    "category": "snack",
    "cook_method": "oven",
    "prep_time_minutes": 15,
    "servings": 2,
    "notes": "Works best with leftover cooked penne that has dried out slightly in the fridge. Season to taste — the more oil you use the crispier they get.",
    "ingredients": [
      { "quantity": 2, "unit": "cups", "name": "cooked penne pasta, leftover" },
      { "quantity": 1, "unit": "tbsp", "name": "avocado oil" },
      { "quantity": 1, "unit": "pinch", "name": "garlic powder, to taste" },
      { "quantity": 1, "unit": "pinch", "name": "onion powder, to taste" },
      { "quantity": 1, "unit": "pinch", "name": "Italian seasoning, to taste" }
    ],
    "instructions": [
      "Toss leftover cooked penne with avocado oil, garlic powder, onion powder, and Italian seasoning.",
      "Spread evenly in air fryer basket.",
      "Air fry at 400°F for 10 minutes until crispy."
    ]
  },
  {
    "title": "Broccoli Cheddar Soup",
    "description": "High-protein broccoli cheddar soup made with blended cottage cheese for a creamy base",
    "category": "main",
    "cook_method": "stove",
    "prep_time_minutes": 25,
    "servings": 4,
    "notes": "Use half milk and half broth for the creamiest texture. Blend the cottage cheese, cheddar, and broth fully smooth before heating to avoid any lumps.",
    "ingredients": [
      { "quantity": 1, "unit": "cup", "name": "cottage cheese" },
      { "quantity": 1, "unit": "cup", "name": "shredded cheddar" },
      { "quantity": 2, "unit": "cups", "name": "broth or milk (or half and half)" },
      { "quantity": 16, "unit": "oz", "name": "fresh broccoli, chopped" },
      { "quantity": 0.5, "unit": "", "name": "white onion, chopped" },
      { "quantity": 2, "unit": "tbsp", "name": "butter" },
      { "quantity": 1, "unit": "tsp", "name": "garlic, minced" },
      { "quantity": 1, "unit": "pinch", "name": "salt and pepper to taste" }
    ],
    "instructions": [
      "Blend cottage cheese, cheddar, and broth together until smooth.",
      "Pour into a saucepan and heat over medium-low, stirring frequently for a few minutes.",
      "In a separate pan, melt butter over medium heat.",
      "Add broccoli, onion, and garlic and saute until softened.",
      "Pour veggie mixture into the soup base and stir to combine.",
      "Let cook for a few more minutes until heated through.",
      "Season with salt and pepper and serve."
    ]
  },
  {
    "title": "French Onion Chicken",
    "description": "Slow cooker shredded chicken in a rich French onion and au jus sauce topped with Swiss cheese",
    "category": "main",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 240,
    "servings": 4,
    "notes": "Cook on high for 3-4 hours, mixing halfway through. Add an extra cup or two of broth to turn this into a soup. Serve over mashed potatoes or cauliflower mash. Swiss cheese on top is a must.",
    "ingredients": [
      { "quantity": 2, "unit": "", "name": "chicken breasts" },
      { "quantity": 1, "unit": "tub", "name": "French onion dip" },
      { "quantity": 1, "unit": "", "name": "white onion, sliced" },
      { "quantity": 2, "unit": "packets", "name": "au jus gravy mix" },
      { "quantity": 0.5, "unit": "cup", "name": "broth" },
      { "quantity": 1, "unit": "cup", "name": "Swiss cheese, sliced or shredded" },
      { "quantity": 1, "unit": "pinch", "name": "Italian seasoning, salt and pepper (optional)" }
    ],
    "instructions": [
      "Add chicken breasts, French onion dip, sliced onion, au jus gravy packets, and broth to a slow cooker.",
      "Season with Italian seasoning, salt, and pepper if desired.",
      "Cook on high for 3-4 hours, mixing halfway through.",
      "Shred chicken and mix again until sauce fully combines.",
      "Top with Swiss cheese and let melt.",
      "Serve over mashed potatoes or cauliflower mash."
    ]
  },
  {
    "title": "Shrimp Cucumber Boats",
    "description": "Seasoned pan-seared shrimp served in hollowed cucumber boats with rice, avocado, jalapeno, and a high-protein sriracha yogurt sauce",
    "category": "main",
    "protein_source": "shrimp",
    "cook_method": "stove",
    "prep_time_minutes": 25,
    "servings": 4,
    "notes": "About 22 shrimp from Kirkland brand works well here. Scoop out a good portion of the cucumber flesh leaving just a thin shell for the boats. For easy sauce drizzling, transfer to a Ziploc bag, push to one corner, and snip a small hole. Leave jalapeno seeds in for extra heat.",
    "ingredients": [
      { "quantity": 22, "unit": "", "name": "large shrimp, peeled and deveined" },
      { "quantity": 1, "unit": "tbsp", "name": "extra virgin olive oil" },
      { "quantity": 2, "unit": "tsp", "name": "paprika" },
      { "quantity": 2, "unit": "tsp", "name": "garlic powder" },
      { "quantity": 2, "unit": "tsp", "name": "oregano or Italian seasoning" },
      { "quantity": 1, "unit": "tsp", "name": "salt" },
      { "quantity": 1, "unit": "", "name": "large cucumber" },
      { "quantity": 1, "unit": "cup", "name": "cooked rice" },
      { "quantity": 1, "unit": "", "name": "avocado, thinly sliced" },
      { "quantity": 1, "unit": "", "name": "jalapeno, sliced" },
      { "quantity": 1, "unit": "cup", "name": "plain Greek yogurt" },
      { "quantity": 2, "unit": "tbsp", "name": "sriracha" },
      { "quantity": 1, "unit": "tsp", "name": "paprika (for sauce)" },
      { "quantity": 1, "unit": "tsp", "name": "garlic powder (for sauce)" },
      { "quantity": 0.5, "unit": "tsp", "name": "salt (for sauce)" }
    ],
    "instructions": [
      "Toss shrimp with olive oil, paprika, garlic powder, oregano, and salt.",
      "Cook shrimp in a pan over medium-high heat for 2-3 minutes per side until pink and crispy on the edges.",
      "Wash cucumber thoroughly and slice in half lengthwise, then cut each half in half again.",
      "Using a spoon, scoop out seeds and a good portion of the cucumber flesh to form boats.",
      "Mix Greek yogurt, sriracha, paprika, garlic powder, and salt together until well combined.",
      "Transfer sauce to a Ziploc bag, push to one corner, and snip a small hole for drizzling.",
      "Assemble boats: add cooked rice, avocado slices, shrimp, and jalapeno slices to each cucumber boat.",
      "Drizzle sauce over the top and serve."
    ]
  },
  {
    "title": "High Protein Chocolate Pudding",
    "description": "Creamy blended chocolate pudding made with boiled eggs, cocoa, honey, and vanilla — refrigerated until set",
    "category": "snack",
    "protein_source": "eggs",
    "prep_time_minutes": 125,
    "servings": 4,
    "notes": "Eggs can be room temperature or cold. Blend until completely smooth — no chunks. Refrigerate for at least 2 hours before serving for best texture.",
    "ingredients": [
      { "quantity": 4, "unit": "", "name": "eggs, hard-boiled" },
      { "quantity": 3, "unit": "tbsp", "name": "cocoa powder" },
      { "quantity": 0.5, "unit": "cup", "name": "milk of choice" },
      { "quantity": 0.25, "unit": "cup", "name": "raw honey" },
      { "quantity": 2, "unit": "tsp", "name": "vanilla extract" }
    ],
    "instructions": [
      "Add all ingredients to a blender.",
      "Blend until completely smooth and creamy.",
      "Pour into serving cups and refrigerate for 2 hours before serving."
    ]
  },
  {
    "title": "3 Ingredient Mango Sorbet",
    "description": "No-churn frozen mango sorbet with coconut milk and lime — ready in 5 minutes with no added sugar",
    "category": "snack",
    "prep_time_minutes": 5,
    "servings": 4,
    "notes": "Use frozen mango straight from the freezer for best texture. Totally customizable — swap mango for any frozen fruit. Great for kids.",
    "ingredients": [
      { "quantity": 3, "unit": "cups", "name": "frozen mango chunks" },
      { "quantity": 0.25, "unit": "cup", "name": "coconut milk" },
      { "quantity": 2, "unit": "tbsp", "name": "lime juice" }
    ],
    "instructions": [
      "Add frozen mango, coconut milk, and lime juice to a blender or food processor.",
      "Blend until smooth and creamy.",
      "Serve immediately for a soft serve texture or freeze for 30 minutes for a firmer sorbet."
    ]
  },
  {
    "title": "Avocado Fudgesicles",
    "description": "Creamy chocolate fudgesicles made with avocado, cocoa, and maple syrup — no junk, freezer-ready",
    "category": "snack",
    "prep_time_minutes": 15,
    "servings": 6,
    "notes": "Freeze 4-6 hours or overnight. Double the maple syrup for extra sweetness. Add 2 scoops of chocolate collagen powder for a protein boost. Great as a breakfast, snack, or pre-bed treat.",
    "ingredients": [
      { "quantity": 0.75, "unit": "cup", "name": "mashed avocado" },
      { "quantity": 4, "unit": "tbsp", "name": "unsweetened cocoa powder" },
      { "quantity": 2, "unit": "tsp", "name": "vanilla extract" },
      { "quantity": 2, "unit": "tbsp", "name": "maple syrup" },
      { "quantity": 1.5, "unit": "cups", "name": "whole milk or coconut milk" },
      { "quantity": 2, "unit": "scoops", "name": "chocolate collagen powder (optional)" }
    ],
    "instructions": [
      "Add all ingredients to a blender.",
      "Blend until completely smooth.",
      "Pour into popsicle molds.",
      "Freeze for 4-6 hours or overnight until solid.",
      "Remove from molds and serve."
    ]
  },
  {
    "title": "Chicken Chips",
    "description": "Crispy baked ground chicken chips seasoned with taco spice — a high-protein chip alternative",
    "category": "snack",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 40,
    "servings": 4,
    "notes": "Flatten as thin as possible on the baking sheet for the crispiest result. The baking soda helps with the texture. Pair with salsa for dipping.",
    "ingredients": [
      { "quantity": 1, "unit": "lb", "name": "ground chicken" },
      { "quantity": 1, "unit": "packet", "name": "taco seasoning" },
      { "quantity": 1, "unit": "tsp", "name": "baking soda" },
      { "quantity": 1, "unit": "cup", "name": "salsa (for serving)" }
    ],
    "instructions": [
      "Preheat oven to 375°F.",
      "Mix ground chicken, taco seasoning, and baking soda together until well combined.",
      "Spread mixture as thin as possible on a parchment-lined baking sheet.",
      "Bake for 30 minutes until crispy.",
      "Break into chips and serve with salsa."
    ]
  },
  {
    "title": "Cheesy Stuffed Protein Garlic Sticks",
    "description": "Ground chicken wrapped around mozzarella sticks, brushed with garlic butter, and air fried until golden",
    "category": "snack",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 20,
    "servings": 4,
    "notes": "Press the chicken mixture firmly around each mozzarella stick so it holds together during cooking. Flip halfway through for even browning. Makes 3-4 sticks.",
    "ingredients": [
      { "quantity": 8, "unit": "oz", "name": "ground chicken" },
      { "quantity": 0.5, "unit": "cup", "name": "grated parmesan" },
      { "quantity": 1, "unit": "", "name": "egg" },
      { "quantity": 4, "unit": "", "name": "mozzarella sticks" },
      { "quantity": 2, "unit": "tbsp", "name": "melted butter" },
      { "quantity": 1, "unit": "tsp", "name": "minced garlic" },
      { "quantity": 1, "unit": "tsp", "name": "fresh parsley, chopped" }
    ],
    "instructions": [
      "Mix ground chicken, parmesan, and egg together until well combined.",
      "Divide mixture and press firmly around each mozzarella stick.",
      "Mix melted butter, minced garlic, and parsley together.",
      "Brush garlic butter mixture over each stick.",
      "Air fry at 400°F for 10 minutes flipping halfway through until golden and cooked through."
    ]
  },
  {
    "title": "High-Protein Blueberry Donut Holes",
    "description": "Cottage cheese and blueberry donut holes made with almond flour — air fried until golden",
    "category": "snack",
    "protein_source": "yogurt",
    "cook_method": "oven",
    "prep_time_minutes": 15,
    "servings": 2,
    "notes": "Strain cottage cheese as dry as possible before mixing — this is key for the dough holding together. Add more almond flour if dough is too wet. Roll balls firmly so they hold their shape. Makes 6 donut holes.",
    "ingredients": [
      { "quantity": 0.5, "unit": "cup", "name": "cottage cheese, strained dry" },
      { "quantity": 0.5, "unit": "cup", "name": "blueberries" },
      { "quantity": 0.5, "unit": "cup", "name": "almond flour" },
      { "quantity": 0.25, "unit": "cup", "name": "sweetener of choice" }
    ],
    "instructions": [
      "Strain cottage cheese thoroughly until as dry as possible.",
      "Mix cottage cheese, blueberries, almond flour, and sweetener together until a dough forms.",
      "Add more almond flour if dough is too wet.",
      "Divide dough into 6 equal pieces and roll each firmly into a ball.",
      "Air fry at 360°F for 8 minutes until golden."
    ]
  },
  {
    "title": "Chicken Fries",
    "description": "Blended seasoned chicken piped into fry shapes and air fried — no breading, all protein",
    "category": "main",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 15,
    "servings": 4,
    "notes": "Use a piping bag or cut the corner off a Ziploc bag to pipe the chicken mixture into fry shapes. Blend until completely smooth for best results.",
    "ingredients": [
      { "quantity": 10.5, "unit": "oz", "name": "chicken breast (about 2 small)" },
      { "quantity": 2, "unit": "", "name": "eggs" },
      { "quantity": 0.5, "unit": "tsp", "name": "garlic powder" },
      { "quantity": 0.5, "unit": "tsp", "name": "onion powder" },
      { "quantity": 0.5, "unit": "tsp", "name": "paprika" },
      { "quantity": 1, "unit": "pinch", "name": "salt and pepper to taste" }
    ],
    "instructions": [
      "Add chicken breast, eggs, garlic powder, onion powder, paprika, salt, and pepper to a blender.",
      "Blend until completely smooth.",
      "Transfer mixture to a piping bag or Ziploc with the corner cut off.",
      "Pipe into fry shapes onto the air fryer basket.",
      "Air fry at 350°F for 10 minutes until cooked through."
    ]
  },
  {
    "title": "Healthy Mayo",
    "description": "Egg-based mayo with no oil — just hardboiled eggs, mustard, vinegar, and water blended smooth",
    "category": "sauce",
    "protein_source": "eggs",
    "cook_method": "stove",
    "prep_time_minutes": 15,
    "servings": 4,
    "notes": "Blend very well for a smooth creamy consistency. Store in the fridge. Use as a clean swap for regular mayo.",
    "ingredients": [
      { "quantity": 4, "unit": "", "name": "eggs, hardboiled" },
      { "quantity": 1, "unit": "tbsp", "name": "mustard" },
      { "quantity": 1, "unit": "tbsp", "name": "vinegar" },
      { "quantity": 1, "unit": "pinch", "name": "salt" },
      { "quantity": 0.5, "unit": "cup", "name": "water" }
    ],
    "instructions": [
      "Hardboil 4 eggs and let cool completely.",
      "Add eggs, mustard, vinegar, salt, and water to a blender.",
      "Blend until very smooth and creamy.",
      "Store in the fridge until ready to use."
    ]
  },
  {
    "title": "Pancake Breakfast Sandwich",
    "description": "Banana coconut flour pancakes used as buns for a beef slider, fried egg, and hot honey",
    "category": "main",
    "protein_source": "beef",
    "cook_method": "stove",
    "prep_time_minutes": 25,
    "servings": 4,
    "notes": "The pancakes act as the buns — make them slightly smaller and thicker than a regular pancake so they hold up to the sandwich. Hot honey and maple syrup both work great as a drizzle.",
    "ingredients": [
      { "quantity": 4, "unit": "", "name": "eggs (for pancake batter)" },
      { "quantity": 1, "unit": "", "name": "banana, mashed" },
      { "quantity": 0.5, "unit": "cup", "name": "coconut flour" },
      { "quantity": 1, "unit": "lb", "name": "ground beef" },
      { "quantity": 4, "unit": "", "name": "eggs (for frying)" },
      { "quantity": 1, "unit": "tbsp", "name": "hot honey or maple syrup" },
      { "quantity": 1, "unit": "pinch", "name": "salt and pepper to taste" }
    ],
    "instructions": [
      "Mash banana and whisk together with 4 eggs and coconut flour until a batter forms.",
      "Cook pancakes on a greased skillet over medium heat, making them slightly smaller and thicker than normal. Set aside.",
      "Form ground beef into slider-sized patties and season with salt and pepper.",
      "Cook beef patties in the same skillet over medium-high heat to desired doneness.",
      "Fry remaining eggs in the skillet to desired doneness.",
      "Assemble sandwich: pancake bun, beef slider, fried egg, drizzle of hot honey or maple syrup, top with second pancake bun.",
      "Serve immediately."
    ]
  },
  {
    "title": "Hawaiian Rolls with Ham and Cheese",
    "description": "Soft honey-glazed pull-apart rolls baked from scratch, sliced and stuffed with ham, mayo, and cheese",
    "category": "main",
    "protein_source": "pork",
    "cook_method": "oven",
    "prep_time_minutes": 75,
    "servings": 12,
    "notes": "Makes 12 rolls in a 9x13 dish. Brush with butter before AND after baking while still warm. Slice the entire slab of rolls in half horizontally to layer the filling — don't separate individual rolls. Return to oven after filling to melt cheese and warm ham.",
    "ingredients": [
      { "quantity": 1, "unit": "cup", "name": "warm water" },
      { "quantity": 2.25, "unit": "tsp", "name": "active dry yeast (1 standard packet)" },
      { "quantity": 0.33, "unit": "cup", "name": "honey" },
      { "quantity": 0.25, "unit": "cup", "name": "avocado oil" },
      { "quantity": 1, "unit": "tsp", "name": "salt" },
      { "quantity": 3, "unit": "cups", "name": "all-purpose flour" },
      { "quantity": 2, "unit": "tbsp", "name": "melted butter (for topping)" },
      { "quantity": 1, "unit": "lb", "name": "ham, sliced" },
      { "quantity": 0.5, "unit": "cup", "name": "mayo" },
      { "quantity": 1, "unit": "cup", "name": "cheese, sliced" }
    ],
    "instructions": [
      "Combine warm water, yeast, and honey in a small bowl. Stir lightly and let sit 5-10 minutes until frothy.",
      "In a large bowl, whisk together flour, salt, and avocado oil.",
      "Add frothy yeast mixture and mix until a dough forms.",
      "Turn dough onto a lightly floured surface and knead 2-3 minutes until smooth and elastic.",
      "Shape into 12 balls and place in a greased 9x13 baking dish.",
      "Cover with a clean kitchen towel and let rise 30-45 minutes until puffy.",
      "Preheat oven to 375°F.",
      "Brush rolls with melted butter and bake 18-20 minutes until golden brown.",
      "Brush again with remaining melted butter while still warm.",
      "Once cooled slightly, slice the entire slab of rolls horizontally in half.",
      "Layer ham, mayo, and cheese on the bottom half.",
      "Replace the top half and return to oven for 8-10 minutes until cheese is melted.",
      "Pull apart and serve."
    ]
  },
  {
    "title": "Air Fryer Pesto and Egg Bagel",
    "description": "Bagel topped with pesto, a cracked egg, cheddar, and chilli flakes — air fried in minutes",
    "category": "main",
    "protein_source": "eggs",
    "cook_method": "oven",
    "prep_time_minutes": 10,
    "servings": 1,
    "notes": "180C = 356F. Line air fryer with baking paper for easy cleanup or cook directly in the basket. Reduced fat cheddar works great. Chilli flakes are optional but recommended.",
    "ingredients": [
      { "quantity": 1, "unit": "", "name": "bagel" },
      { "quantity": 2, "unit": "", "name": "eggs" },
      { "quantity": 30, "unit": "g", "name": "cheddar cheese, reduced fat" },
      { "quantity": 1, "unit": "tbsp", "name": "green pesto" },
      { "quantity": 1, "unit": "pinch", "name": "salt and pepper" },
      { "quantity": 1, "unit": "pinch", "name": "chilli flakes (optional)" }
    ],
    "instructions": [
      "Line air fryer basket with baking paper if desired.",
      "Spread pesto on the bagel and place in the air fryer.",
      "Crack eggs directly onto the bagel.",
      "Sprinkle with chilli flakes, salt, and pepper.",
      "Top with shredded cheddar cheese.",
      "Air fry at 356F (180C) for 6-7 minutes until egg is set and cheese is melted."
    ]
  },
  {
    "title": "Chocolate Egg Mousse",
    "description": "Creamy high-protein chocolate mousse made with hardboiled eggs, Greek yogurt, and cacao",
    "category": "snack",
    "protein_source": "eggs",
    "prep_time_minutes": 20,
    "servings": 4,
    "notes": "Add cacao powder to taste — start with 2 tbsp and adjust from there. Top with cinnamon before serving. Chill in the fridge for a thicker consistency. Great as a dessert or high-protein snack.",
    "ingredients": [
      { "quantity": 6, "unit": "", "name": "eggs, hard-boiled" },
      { "quantity": 170, "unit": "g", "name": "Greek yogurt" },
      { "quantity": 30, "unit": "g", "name": "maple syrup" },
      { "quantity": 2, "unit": "tbsp", "name": "cacao powder, to taste" },
      { "quantity": 1, "unit": "pinch", "name": "cinnamon (for topping)" }
    ],
    "instructions": [
      "Hard-boil eggs and let cool completely.",
      "Add eggs, Greek yogurt, maple syrup, and cacao powder to a blender.",
      "Blend until completely smooth and creamy.",
      "Taste and adjust cacao powder as desired.",
      "Pour into serving glasses and top with a pinch of cinnamon.",
      "Serve immediately or chill in the fridge for a thicker consistency."
    ]
  },
  {
    "title": "Banana Mug Cake",
    "description": "Single-serve banana almond flour cake made in a mug and microwaved in 2 minutes",
    "category": "snack",
    "protein_source": "eggs",
    "prep_time_minutes": 5,
    "servings": 1,
    "notes": "Use an overripe banana for best sweetness and texture. Cool completely before eating — it continues to cook after coming out of the microwave. Microwave wattages vary so check at 90 seconds first.",
    "ingredients": [
      { "quantity": 1, "unit": "medium", "name": "overripe banana, mashed" },
      { "quantity": 1, "unit": "", "name": "egg" },
      { "quantity": 0.5, "unit": "cup", "name": "almond flour" },
      { "quantity": 0.5, "unit": "tbsp", "name": "coconut oil" },
      { "quantity": 0.25, "unit": "tsp", "name": "baking powder" },
      { "quantity": 1, "unit": "tbsp", "name": "milk of choice" },
      { "quantity": 1, "unit": "pinch", "name": "cinnamon powder" }
    ],
    "instructions": [
      "Mash banana well in a large mug.",
      "Add egg, almond flour, coconut oil, baking powder, milk, and cinnamon.",
      "Mix everything together until well combined.",
      "Microwave for 2 minutes.",
      "Cool completely before serving."
    ]
  },
  {
    "title": "Homemade Marshmallows",
    "description": "Clean 2-ingredient marshmallows made with pure juice and gelatin — whipped fluffy and set in a tray",
    "category": "snack",
    "prep_time_minutes": 30,
    "servings": 12,
    "notes": "Pomegranate or tart cherry juice both work great. Whipping can take 10-15 minutes — start on low speed and gradually increase to high. Line tray with parchment or grease with coconut oil. Store in an airtight container.",
    "ingredients": [
      { "quantity": 500, "unit": "ml", "name": "pure juice (pomegranate or tart cherry)" },
      { "quantity": 5, "unit": "tbsp", "name": "gelatin powder" }
    ],
    "instructions": [
      "Pour juice into a bowl at room temperature.",
      "Sprinkle gelatin over juice and let bloom for a few minutes.",
      "Transfer to a saucepan and stir over low heat until gelatin is fully dissolved, about 10 minutes.",
      "Remove from heat and let cool to room temperature.",
      "Whip with a hand or stand mixer starting on low speed, gradually increasing to high.",
      "Whip for 10-15 minutes until light and fluffy.",
      "Pour into a parchment-lined or coconut oil-greased tray.",
      "Let rest at room temperature until firm.",
      "Cut into shapes and store in an airtight container."
    ]
  },
  {
    "title": "Fruit and Veggie Snacks",
    "description": "Homemade gummies packed with hidden veggies in four flavors — same squishy texture as store-bought fruit snacks but without dyes or excess sugar",
    "category": "snack",
    "cook_method": "stove",
    "prep_time_minutes": 75,
    "servings": 12,
    "notes": "Base ratio per flavor: 1 cup fruit, 1/4 cup veggie, 1/4 cup juice, 1-2 tbsp sweetener, 3 tbsp grass-fed beef gelatin. Do not use pineapple or kiwi — they contain a compound that prevents the gummies from setting. Store in an airtight container in the fridge for up to 8-9 days. You will need a fruit gummy mold and droppers. Grape spinach flavor ends up tasting like apple juice.\n\nFlavors:\n- Strawberry Beet: 1 cup strawberries, 1/4 cup beets (steam if hard), 1/3 cup pomegranate juice, 2 tbsp maple syrup, 3 tbsp gelatin\n- Mango Carrot: 1 cup mango, 1/4 cup carrots, 1/4 cup orange juice, 1 tbsp honey, 3 tbsp gelatin\n- Blueberry Zucchini: 1 cup blueberries, 1/4 cup zucchini, 1/4 cup pomegranate juice, 2 tbsp maple syrup, 3 tbsp gelatin\n- Grape Spinach: 1 cup green grapes, 1/4 cup spinach, 1/4 cup apple juice, 2 tbsp honey, 3 tbsp gelatin",
    "ingredients": [
      { "quantity": 1, "unit": "cup", "name": "fruit of choice (strawberries, mango, blueberries, or green grapes)" },
      { "quantity": 0.25, "unit": "cup", "name": "veggie of choice (beets, carrots, zucchini, or spinach)" },
      { "quantity": 0.25, "unit": "cup", "name": "juice of choice (pomegranate, orange, or apple)" },
      { "quantity": 1.5, "unit": "tbsp", "name": "sweetener (maple syrup or honey)" },
      { "quantity": 3, "unit": "tbsp", "name": "grass-fed beef gelatin" }
    ],
    "instructions": [
      "Process fruit, veggie, juice, and sweetener together in a blender until smooth.",
      "Pour mixture into a saucepan over medium heat.",
      "Once warm, whisk in gelatin until fully dissolved.",
      "Use droppers to fill gummy molds with the mixture.",
      "Refrigerate for 1 hour until firm.",
      "Remove from molds and serve.",
      "Store in an airtight container in the fridge for up to 8-9 days."
    ]
  },
  {
    "title": "Air Fryer Bagels",
    "description": "2-ingredient bagels made with self-rising flour and Greek yogurt",
    "category": "snack",
    "protein_source": "yogurt",
    "cook_method": "oven",
    "prep_time_minutes": 15,
    "servings": 6,
    "notes": "Air fryer at 350°F. Makes about 6 bagels. Top with topping of choice before air frying.",
    "ingredients": [
      { "quantity": 2, "unit": "cups", "name": "self-rising flour" },
      { "quantity": 1, "unit": "cup", "name": "Greek yogurt" },
      { "quantity": 2, "unit": "tbsp", "name": "Greek yogurt (extra)" },
      { "quantity": 1, "unit": "", "name": "egg (for egg wash)" },
      { "quantity": 1, "unit": "tbsp", "name": "topping of choice (everything bagel seasoning, sesame seeds, etc.)" }
    ],
    "instructions": [
      "Mix self-rising flour and Greek yogurt together until a dough forms.",
      "Shape dough into 6 bagels.",
      "Brush tops with egg wash.",
      "Add topping of choice.",
      "Air fry at 350°F for 8 minutes until golden."
    ]
  },
  {
    "title": "High Protein Chicken Calzone",
    "description": "Ground chicken calzones with cream cheese, spinach, tomato, and mozzarella",
    "category": "main",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 40,
    "servings": 4,
    "notes": "Shape into small calzone-style mounds on parchment paper. Cooked through when golden brown.",
    "ingredients": [
      { "quantity": 1, "unit": "lb", "name": "ground chicken" },
      { "quantity": 2, "unit": "oz", "name": "cream cheese" },
      { "quantity": 1, "unit": "cup", "name": "chopped spinach" },
      { "quantity": 1, "unit": "small", "name": "tomato, diced" },
      { "quantity": 0.5, "unit": "cup", "name": "grated mozzarella" },
      { "quantity": 1, "unit": "", "name": "egg, beaten" },
      { "quantity": 0.25, "unit": "cup", "name": "breadcrumbs" },
      { "quantity": 1, "unit": "pinch", "name": "salt and pepper to taste" }
    ],
    "instructions": [
      "Preheat oven to 375°F.",
      "In a bowl, mix ground chicken, cream cheese, spinach, tomato, mozzarella, salt, and pepper.",
      "Scoop portions onto a parchment-lined baking sheet and shape into small calzone-style mounds.",
      "Brush tops with beaten egg and sprinkle breadcrumbs over each one.",
      "Bake for 25-30 minutes until golden and cooked through."
    ]
  },
  {
    "title": "Pancake Donuts",
    "description": "Classic pancake batter poured into a donut pan and baked — fluffy, fun, and kid-approved",
    "category": "snack",
    "protein_source": "eggs",
    "cook_method": "oven",
    "prep_time_minutes": 20,
    "servings": 6,
    "notes": "Put sprinkles or toppings in the donut pan first, then pour batter on top. Don't overfill — the mold gives you the donut shape. Can also cook like pancakes on the stovetop.",
    "ingredients": [
      { "quantity": 1.5, "unit": "cups", "name": "all-purpose flour" },
      { "quantity": 3.5, "unit": "tsp", "name": "baking powder" },
      { "quantity": 1, "unit": "tbsp", "name": "white sugar" },
      { "quantity": 0.25, "unit": "tsp", "name": "salt" },
      { "quantity": 1.25, "unit": "cups", "name": "milk" },
      { "quantity": 1, "unit": "", "name": "egg" },
      { "quantity": 3, "unit": "tbsp", "name": "melted butter" }
    ],
    "instructions": [
      "Preheat oven to 350°F.",
      "Mix flour, baking powder, sugar, and salt in a bowl.",
      "Add milk, egg, and melted butter and stir until smooth.",
      "Add sprinkles or toppings to the donut pan first if using.",
      "Pour batter into donut pan, filling each mold about halfway.",
      "Bake for 8-9 minutes until fluffy and cooked through."
    ]
  },
  {
    "title": "Egg Wrap Sushi",
    "description": "Thin egg crepe rolls filled with steak, rice, lettuce, and cheese — cut like sushi rolls",
    "category": "main",
    "protein_source": "beef",
    "cook_method": "stove",
    "prep_time_minutes": 25,
    "servings": 4,
    "notes": "One egg per wrap. Make the egg as thin as possible like a crepe. Filling is flexible — swap steak for chicken or any protein. Add your favorite dipping sauce on the side.",
    "ingredients": [
      { "quantity": 4, "unit": "", "name": "eggs" },
      { "quantity": 1, "unit": "lb", "name": "steak, thinly sliced and cooked" },
      { "quantity": 2, "unit": "cups", "name": "cooked rice" },
      { "quantity": 1, "unit": "cup", "name": "shredded lettuce" },
      { "quantity": 1, "unit": "cup", "name": "shredded cheese" },
      { "quantity": 1, "unit": "tsp", "name": "salt and pepper to taste" }
    ],
    "instructions": [
      "Whisk each egg individually and season with a pinch of salt.",
      "Heat a non-stick pan over medium-low heat and lightly grease.",
      "Pour one egg into the pan and swirl to coat thinly like a crepe.",
      "Cook until just set, about 1-2 minutes, then remove and cool slightly.",
      "Cook steak slices in the same pan, seasoning with salt and pepper.",
      "Lay egg wrap flat and layer rice, steak, lettuce, and cheese across the center.",
      "Roll tightly and slice into sushi-style rounds.",
      "Repeat for remaining wraps."
    ]
  },
  {
    "title": "Low Carb Pizza Hot Pockets",
    "description": "Ground chicken breast flattened and stuffed with cheese and pepperoni — air fried until golden",
    "category": "main",
    "protein_source": "chicken",
    "cook_method": "oven",
    "prep_time_minutes": 20,
    "servings": 2,
    "notes": "Rinse the fat free cheese before adding for a creamier melt. Recipe makes 2 hot pockets. Cajun seasoning like Spicex works great here.",
    "ingredients": [
      { "quantity": 4, "unit": "oz", "name": "ground chicken breast" },
      { "quantity": 0.5, "unit": "tsp", "name": "garlic powder" },
      { "quantity": 0.5, "unit": "tsp", "name": "onion powder" },
      { "quantity": 0.5, "unit": "tsp", "name": "Italian seasoning" },
      { "quantity": 0.5, "unit": "tsp", "name": "Cajun seasoning" },
      { "quantity": 1, "unit": "pinch", "name": "salt and pepper to taste" },
      { "quantity": 0.5, "unit": "cup", "name": "fat free shredded cheese" },
      { "quantity": 1, "unit": "oz", "name": "turkey pepperoni" },
      { "quantity": 2, "unit": "tbsp", "name": "grated Parmesan" }
    ],
    "instructions": [
      "Season ground chicken with garlic powder, onion powder, Italian seasoning, Cajun seasoning, salt, and pepper.",
      "Roll seasoned chicken out into a flat oval shape.",
      "Rinse shredded cheese and pat dry, then layer cheese and pepperoni on one half of the oval.",
      "Fold the plain half over the topped half to close the hot pocket.",
      "Sprinkle Parmesan on top.",
      "Air fry at 400°F for 12-15 minutes until golden and cooked through."
    ]
  },
  {
    "title": "Hot Honey Bacon Egg and Cheese Spirals",
    "description": "Crispy rice paper spirals filled with hot honey bacon, scrambled eggs, and mozzarella — pan fried and served with everything bagel dip",
    "category": "main",
    "protein_source": "eggs",
    "cook_method": "stove",
    "prep_time_minutes": 30,
    "servings": 4,
    "notes": "Roll the filled rice paper into a snail/spiral shape before pan frying. Fry until crispy on both sides. The everything bagel dip doubles as a great sauce for dipping.",
    "ingredients": [
      { "quantity": 4, "unit": "slices", "name": "bacon, cut into pieces" },
      { "quantity": 0.5, "unit": "small", "name": "onion, diced" },
      { "quantity": 2, "unit": "tbsp", "name": "brown sugar" },
      { "quantity": 1, "unit": "tbsp", "name": "honey" },
      { "quantity": 1, "unit": "tbsp", "name": "white vinegar" },
      { "quantity": 1, "unit": "pinch", "name": "red pepper flakes" },
      { "quantity": 1, "unit": "pinch", "name": "salt and pepper to taste" },
      { "quantity": 4, "unit": "sheets", "name": "rice paper" },
      { "quantity": 4, "unit": "", "name": "eggs, scrambled" },
      { "quantity": 1, "unit": "cup", "name": "shredded mozzarella" },
      { "quantity": 2, "unit": "tbsp", "name": "mayo" },
      { "quantity": 2, "unit": "tbsp", "name": "cream cheese" },
      { "quantity": 2, "unit": "tsp", "name": "everything but the bagel seasoning" }
    ],
    "instructions": [
      "Cook bacon pieces in a pan over medium heat until golden brown. Remove and set aside.",
      "In the same pan, cook diced onion until soft.",
      "Add brown sugar, honey, and vinegar to the onions. Stir and cook until bubbling.",
      "Add bacon back in along with red pepper flakes, salt, and pepper. Stir to combine and set aside.",
      "Scramble eggs in a separate pan and set aside.",
      "Mix mayo, cream cheese, and everything bagel seasoning together to make the dip. Refrigerate until ready to serve.",
      "Wet a sheet of rice paper until pliable.",
      "Layer scrambled eggs, hot honey bacon mixture, and mozzarella in the center.",
      "Roll into a tight spiral snail shape.",
      "Pan fry over medium heat until crispy and golden on both sides.",
      "Repeat for remaining rolls. Serve with everything bagel dip."
    ]
  },
  {
    "title": "Ginger Tea Remedy",
    "description": "Anti-inflammatory ginger tea with turmeric, black pepper, cayenne, lemon, and honey",
    "category": "drink",
    "cook_method": "stove",
    "prep_time_minutes": 15,
    "servings": 2,
    "notes": "Add turmeric towards the end to avoid staining stainless steel pots. Add lemon and honey only after tea has fully cooled to preserve vitamin C and bioactive compounds in the honey. Use organic ginger when possible. Powdered turmeric works well — the more ginger the better.",
    "ingredients": [
      { "quantity": 1, "unit": "knob", "name": "fresh ginger, grated generously" },
      { "quantity": 1, "unit": "tsp", "name": "turmeric powder" },
      { "quantity": 1, "unit": "pinch", "name": "black pepper, freshly ground" },
      { "quantity": 1, "unit": "pinch", "name": "cayenne pepper (extra hot)" },
      { "quantity": 1, "unit": "", "name": "lemon, juiced" },
      { "quantity": 1, "unit": "tbsp", "name": "honey" },
      { "quantity": 2, "unit": "cups", "name": "water" }
    ],
    "instructions": [
      "Grate a generous amount of fresh ginger into a pot of water.",
      "Bring to a boil then reduce to a simmer for 10 minutes.",
      "Add turmeric powder towards the end of simmering.",
      "Pour into glasses and add a few turns of fresh black pepper to each glass.",
      "Add a dash of cayenne pepper to each glass.",
      "Allow tea to fully cool before adding lemon juice and honey.",
      "Stir and serve."
    ]
  },
  {
    "title": "Homemade Flour Tortillas",
    "description": "Buttery, soft homemade tortillas cooked on a cast iron comal — you'll never buy store-bought again",
    "category": "side",
    "cook_method": "stove",
    "prep_time_minutes": 35,
    "servings": 12,
    "notes": "Brush the comal or cast iron with olive oil for a richer taste. Roll each tortilla very thin — almost see-through. Let the dough rest the full 10-15 minutes for best texture. Makes 12 tortillas.",
    "ingredients": [
      { "quantity": 3, "unit": "cups", "name": "all-purpose flour" },
      { "quantity": 5, "unit": "tbsp", "name": "salted butter, room temperature" },
      { "quantity": 2, "unit": "tsp", "name": "baking powder" },
      { "quantity": 1.5, "unit": "tsp", "name": "kosher salt" },
      { "quantity": 1, "unit": "cup", "name": "hot water" },
      { "quantity": 1, "unit": "tbsp", "name": "olive oil (for cooking)" }
    ],
    "instructions": [
      "In a large mixing bowl, combine flour, baking powder, and salt.",
      "Add butter and rub into the flour mixture with your hands until sandy and crumbly.",
      "Slowly pour in hot water and stir until dough begins to form.",
      "Knead just a few times until smooth, then cover with a damp towel and rest for 10-15 minutes.",
      "Divide dough into 12 even pieces and roll each into a ball.",
      "Roll each ball out very thin — almost see-through.",
      "Heat cast iron or comal over medium heat and brush lightly with olive oil.",
      "Cook each tortilla 30-45 seconds per side until bubbles form and golden spots appear.",
      "Stack finished tortillas under a towel to keep warm and soft."
    ]
  },
]
// ────────────────────────────────────────────────────────────────────────────

async function run() {
  if (!recipes.length) { console.log('No recipes to import.'); return }

  const { data: profiles } = await supabase.from('profiles').select('id').limit(1)
  if (!profiles?.length) { console.error('No profiles found'); process.exit(1) }
  const userId = profiles[0].id

  const { data: books } = await supabase.from('recipe_books').select('id, name').eq('owner_id', userId)
  if (!books?.length) { console.error('No recipe books found'); process.exit(1) }
  const bookId = books[0].id
  console.log(`Importing into: "${books[0].name}"`)

  // Fetch existing titles to skip duplicates
  const { data: existing } = await supabase.from('recipes').select('title').eq('book_id', bookId)
  const existingTitles = new Set((existing ?? []).map(r => r.title))

  let success = 0, skipped = 0, failed = 0

  for (const recipe of recipes) {
    if (existingTitles.has(recipe.title)) {
      console.log(`⏭  ${recipe.title} (already exists)`)
      skipped++
      continue
    }

    const { ingredients, instructions, category, cook_method, ...rest } = recipe

    const { data, error } = await supabase
      .from('recipes')
      .insert({
        ...rest,
        category: category || null,
        cook_method: cook_method || null,
        book_id: bookId,
      })
      .select()
      .single()

    if (error) {
      console.error(`✗ ${recipe.title}: ${error.message}`)
      failed++
      continue
    }

    if (ingredients?.length) {
      await supabase.from('ingredients').insert(
        ingredients.map((ing, i) => ({ ...ing, recipe_id: data.id, sort_order: i }))
      )
    }

    if (instructions?.length) {
      await supabase.from('instructions').insert(
        instructions.map((content, i) => ({
          recipe_id: data.id,
          step_number: i + 1,
          content: typeof content === 'string' ? content : content.content,
        }))
      )
    }

    console.log(`✓ ${recipe.title}`)
    success++
  }

  console.log(`\nDone: ${success} imported, ${skipped} skipped, ${failed} failed`)
}

run()
