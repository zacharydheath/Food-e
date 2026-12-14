-- Backfill recipes.flavor_profile (approved 2026-12-13)
-- 32 savory, 23 sweet; 9 left NULL on purpose (plain breads, sauces, drink)

begin;

-- sweet (23)
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'High-Protein Strawberry Cheesecake';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'High-Protein Chocolate Lava Cake';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'High-Protein Chocolate Cheesecake';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'High-Protein Apple Cake';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Immune Support Gummy Bears';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Sheet Pan Cottage Cheese Pancakes';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Toddler Wake-Up Muffins';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Banana Donut Holes';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Raspberry Baked Yogurt';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Flourless French Toast';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Zach''s Chewy Chocolate Chip Cookies';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Cuisinart Cinnamon Raisin Bread';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Raspberry Cheesecake Swiss Rolls';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Cottage Cheese Toast';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'High Protein Chocolate Pudding';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = '3 Ingredient Mango Sorbet';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Avocado Fudgesicles';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'High-Protein Blueberry Donut Holes';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Chocolate Egg Mousse';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Banana Mug Cake';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Homemade Marshmallows';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Fruit and Veggie Snacks';
UPDATE recipes SET flavor_profile = 'sweet' WHERE title = 'Pancake Donuts';

-- savory (32)
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Pizza Onion Ring Chips';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Homemade Carnivore Bars';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Meatloaf Muffins';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Spinach Stuffed Crispy Ham Pockets';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Crispy Salami Tacos';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Enoki Mushroom Beef Rolls';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Chicken Alfredo Hot Pocket';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Carnivore Pizza Rolls';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'One-Ingredient Parmesan Cheetos';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Savory Chicken Donuts';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Crispy Pizza Balls';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Zero Carb Chicken Bread';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Carnivore Empanadas';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Keto Pizza Rings';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'High-Protein Bagel Bites';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Ham & Broccoli Alfredo';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'One-Ingredient Cheez-Its';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Zero Carb Chicken Crust Mexican Pizza';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Leftover Pasta Chips';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Broccoli Cheddar Soup';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'French Onion Chicken';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Shrimp Cucumber Boats';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Chicken Chips';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Cheesy Stuffed Protein Garlic Sticks';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Chicken Fries';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Pancake Breakfast Sandwich';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Hawaiian Rolls with Ham and Cheese';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Air Fryer Pesto and Egg Bagel';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'High Protein Chicken Calzone';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Egg Wrap Sushi';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Low Carb Pizza Hot Pockets';
UPDATE recipes SET flavor_profile = 'savory' WHERE title = 'Hot Honey Bacon Egg and Cheese Spirals';

commit;

-- Expect the 9 intentional NULLs; anything else did not match a title exactly
SELECT title FROM recipes WHERE flavor_profile IS NULL;
