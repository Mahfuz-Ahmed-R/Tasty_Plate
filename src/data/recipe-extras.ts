export interface IngredientNote {
  ingredient: string;
  why: string;
  swap?: string;
}

export interface RecipeFaqItem {
  group: "General" | "Ingredients & Swaps" | "Cooking & Storage";
  q: string;
  a: string;
}

export interface ProcessImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface StepProcessImage extends ProcessImage {
  /** 0-based index of the instruction step after which this photo appears */
  stepIndex: number;
}

export interface ServeWithItem {
  slug: string;
  note: string;
}

export interface RecipeExtra {
  ingredientNotes: IngredientNote[];
  faq: RecipeFaqItem[];
  serveWith: ServeWithItem[];
  ingredientsImage?: ProcessImage;
  stepImages?: StepProcessImage[];
}

export const RECIPE_EXTRAS: Record<string, RecipeExtra> = {
  "dumpling-lasagna": {
    ingredientsImage: {
      src: "/images/steps/dumpling-lasagna-ingredients.jpg",
      alt: "Dumpling lasagna ingredients including ground pork, wonton wrappers, napa cabbage, ginger, garlic, spring onions, soy sauce and chilli oil",
      caption: "Everything you need — no dumpling folding required.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/dumpling-lasagna-cooking.jpg",
        alt: "Layered wonton wrappers and seasoned pork filling in a ceramic bowl next to a bamboo steamer",
        caption: "Keep the pork layers thin so every spoonful stays juicy and cooks evenly.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Ground pork",
        why: "Naturally higher fat keeps the steamed layers juicy like soup dumplings.",
        swap: "Use ground chicken or turkey, or finely chopped mushrooms + tofu for a meat-free version.",
      },
      {
        ingredient: "Wonton wrappers",
        why: "Thin square wrappers steam into silky noodle sheets in minutes.",
        swap: "Round gyoza/dumpling wrappers work just as well — overlap slightly if needed.",
      },
      {
        ingredient: "Napa cabbage",
        why: "Releases sweet moisture as it steams so the pork stays tender, not dense.",
        swap: "Regular green cabbage or finely grated zucchini (squeezed dry) works too.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "What if I don't have a bamboo steamer?",
        a: "Set a heat-proof bowl on a crumpled foil ring or small trivet inside a deep pot with 2 cm of boiling water, cover tightly with a lid, and steam as directed.",
      },
      {
        group: "General",
        q: "Can I make this in one big dish instead of individual bowls?",
        a: "Yes — use a shallow heat-proof pie dish or casserole dish and add 3–5 extra minutes of steaming time until the centre reaches 71°C/160°F.",
      },
      {
        group: "Cooking & Storage",
        q: "How do I store and reheat leftovers?",
        a: "Keep covered in the fridge for up to 3 days. Reheat in the microwave with a splash of water and a damp paper towel on top so the wrappers stay soft.",
      },
    ],
    serveWith: [
      { slug: "caesar-salad", note: "Crisp green crunch alongside rich steamed dumplings" },
      { slug: "greek-salad", note: "Fresh, bright contrast to savoury pork & chilli oil" },
      { slug: "lava-cake", note: "Quick 20-minute warm dessert to finish" },
    ],
  },

  "sushi-tacos": {
    ingredientsImage: {
      src: "/images/steps/sushi-tacos-ingredients.jpg",
      alt: "Sushi taco ingredients: nori sheets, sushi rice, cubed salmon, sliced avocado, cream cheese and spicy mayo",
      caption: "Prep all the fillings first so the nori shells stay crisp when assembled.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/sushi-tacos-cooking.jpg",
        alt: "Crispy nori sheet folded and filled with warm sushi rice, salmon cubes, avocado and spicy mayo",
        caption: "Fill the crispy nori shell right before serving so it stays crunchy.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Nori sheets",
        why: "Forms a crisp, savoury shell that holds warm rice without frying.",
        swap: "Cut full sheets into quarters for mini party-sized sushi tacos.",
      },
      {
        ingredient: "Short-grain sushi rice",
        why: "Sticky enough to hold its shape inside the taco without crumbling.",
        swap: "Medium-grain jasmine rice works in a pinch if slightly under-watered.",
      },
      {
        ingredient: "Salmon",
        why: "Rich, buttery texture pairs with creamy avocado and crisp nori.",
        swap: "Use pan-seared salmon flakes, cooked shrimp, or crispy tofu if you prefer cooked fillings.",
      },
    ],
    faq: [
      {
        group: "General",
        q: "Can I make sushi tacos ahead of time?",
        a: "Prep the rice, salmon, and toppings ahead, but assemble right before eating — nori softens quickly once it touches warm rice.",
      },
      {
        group: "Ingredients & Swaps",
        q: "What if I don't eat raw fish?",
        a: "Swap in cooked teriyaki salmon, crab sticks, crispy tempura prawns, or smoked salmon.",
      },
      {
        group: "Cooking & Storage",
        q: "How do I keep the nori shell crispy?",
        a: "Toast the nori sheet lightly over a dry pan for 5 seconds per side before folding, and serve immediately after filling.",
      },
    ],
    serveWith: [
      { slug: "dumpling-lasagna", note: "Turn it into an easy Asian-inspired dinner spread" },
      { slug: "greek-salad", note: "Light, crunchy side salad" },
      { slug: "tiramisu", note: "Make-ahead dessert while you prep the tacos" },
    ],
  },

  "garlic-pasta": {
    ingredientsImage: {
      src: "/images/steps/garlic-pasta-ingredients.jpg",
      alt: "Creamy garlic pasta ingredients: spaghetti, garlic cloves, olive oil, parmesan cheese, butter, chilli flakes and parsley",
      caption: "Pantry staples that turn into a glossy restaurant sauce in 15 minutes.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/garlic-pasta-cooking.jpg",
        alt: "Golden sliced garlic sizzling gently in olive oil and pasta tossed in a stainless steel skillet",
        caption: "Keep the heat medium-low so the garlic turns golden and sweet, never bitter.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Garlic",
        why: "Infuses the butter and cream with sweet, mellow garlic flavour.",
        swap: "Use 4–6 cloves for bold flavour, or 2 cloves for a milder family-friendly sauce.",
      },
      {
        ingredient: "Parmesan cheese",
        why: "Thickens the cream naturally and adds salty umami depth.",
        swap: "Grana Padano or Pecorino Romano (use slightly less salt if using Pecorino).",
      },
      {
        ingredient: "Cooking cream",
        why: "Coats the pasta in a silky sauce without splitting over gentle heat.",
        swap: "Half-and-half or evaporated milk + 1 tbsp extra butter for a lighter finish.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "Why did my garlic taste bitter?",
        a: "Garlic burns fast! Keep the pan on medium-low and add the cream as soon as the garlic smells fragrant and turns pale gold.",
      },
      {
        group: "Ingredients & Swaps",
        q: "Can I add protein or veggies to this pasta?",
        a: "Yes — toss in leftover rotisserie chicken, sautéed prawns, baby spinach, or roasted mushrooms right at the end.",
      },
      {
        group: "Cooking & Storage",
        q: "How do I reheat creamy pasta without it drying out?",
        a: "Warm gently in a pan or microwave with 1–2 tablespoons of milk or water per serving to loosen the sauce.",
      },
    ],
    serveWith: [
      { slug: "caesar-salad", note: "Classic crisp pairing with creamy pasta" },
      { slug: "salmon", note: "Add seared lemon salmon on top or on the side" },
      { slug: "lava-cake", note: "Rich chocolate finish after a quick pasta night" },
    ],
  },

  "beef-burger": {
    ingredientsImage: {
      src: "/images/steps/beef-burger-ingredients.jpg",
      alt: "Classic beef burger ingredients: seasoned beef patties, brioche buns, cheddar slices, lettuce, tomato, red onion and pickles",
      caption: "Simple seasoning lets the beef and melted cheddar shine.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/beef-burger-cooking.jpg",
        alt: "Two beef patties searing in a hot cast-iron skillet with melted cheddar cheese",
        caption: "Don't press the patties while searing — let a deep crust form, then melt the cheddar.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Ground beef (80/20)",
        why: "20% fat keeps the burger juicy and creates a caramelised crust in the pan.",
        swap: "Leaner beef works if you mix in 1 tbsp grated onion or Worcestershire sauce for moisture.",
      },
      {
        ingredient: "Cheddar cheese",
        why: "Sharp flavour and clean melt that drapes over the hot patty.",
        swap: "American cheese for classic diner melt, or Swiss/provolone.",
      },
      {
        ingredient: "Brioche buns",
        why: "Soft, slightly sweet crumb holds juicy patties without falling apart.",
        swap: "Sesame burger buns or potato buns — always toast them cut-side down first.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "How do I stop my burger patties from puffing up in the middle?",
        a: "Press a shallow thumbprint dimple into the centre of each raw patty before cooking so it stays flat as it shrinks.",
      },
      {
        group: "Cooking & Storage",
        q: "What internal temperature should beef burgers reach?",
        a: "Cook ground beef patties to 71°C/160°F (medium/well) for food safety, using an instant-read thermometer.",
      },
      {
        group: "General",
        q: "Can I cook these on an outdoor BBQ grill?",
        a: "Yes — preheat the grill to high, oil the grates lightly, and sear 3–4 minutes per side.",
      },
    ],
    serveWith: [
      { slug: "caesar-salad", note: "Crunchy salad to balance a rich burger" },
      { slug: "greek-salad", note: "Fresh cucumber & tomato side" },
      { slug: "choc-chip-cookies", note: "Classic American-style dessert" },
    ],
  },

  pancakes: {
    ingredientsImage: {
      src: "/images/steps/pancakes-ingredients.jpg",
      alt: "Fluffy pancakes ingredients: flour, sugar, baking powder, milk, eggs, melted butter and honey",
      caption: "Everything whisks together in one bowl in under 5 minutes.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/pancakes-cooking.jpg",
        alt: "Golden-brown fluffy pancakes cooking in a buttered skillet with bubbles forming on top",
        caption: "Wait for bubbles to pop across the surface before flipping.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Baking powder",
        why: "Creates airy pockets on the hot griddle for thick, fluffy pancakes.",
        swap: "Make sure it's fresh (under 6 months old) — expired baking powder gives flat pancakes.",
      },
      {
        ingredient: "Milk + eggs",
        why: "Adds structure and tender moisture without making the batter heavy.",
        swap: "Use buttermilk for extra tang, or oat/almond milk for dairy-free.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "Why is my first pancake always too dark or pale?",
        a: "The pan temperature is still stabilizing. Give the skillet 2 full minutes on medium-low before pouring, and wipe excess butter between batches.",
      },
      {
        group: "General",
        q: "Should the batter be completely smooth?",
        a: "No! Small lumps are good — over-mixing develops gluten and makes pancakes rubbery.",
      },
      {
        group: "Cooking & Storage",
        q: "Can I freeze leftover pancakes?",
        a: "Yes — stack with parchment paper between them in a freezer bag for up to 2 months. Reheat straight in the toaster.",
      },
    ],
    serveWith: [
      { slug: "avocado-toast", note: "Savoury brunch pairing for a weekend spread" },
      { slug: "french-toast", note: "Build a full breakfast table" },
      { slug: "muffins", note: "Great make-ahead breakfast companion" },
    ],
  },

  "chicken-alfredo": {
    ingredientsImage: {
      src: "/images/steps/chicken-alfredo-ingredients.jpg",
      alt: "Chicken Alfredo ingredients: raw chicken breasts, fettuccine pasta, heavy cream, parmesan cheese, butter, garlic and parsley",
      caption: "Freshly grated parmesan melts smoothly without clumping.",
    },
    stepImages: [
      {
        stepIndex: 3,
        src: "/images/steps/chicken-alfredo-cooking.jpg",
        alt: "Golden seared chicken strips and fettuccine tossed in creamy parmesan garlic Alfredo sauce in a skillet",
        caption: "Toss the pasta directly in the simmering Alfredo sauce with a splash of pasta water.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Chicken breasts",
        why: "Lean, quick-searing protein that slices cleanly over pasta.",
        swap: "Boneless skinless chicken thighs stay even juicier if you prefer dark meat.",
      },
      {
        ingredient: "Fettuccine",
        why: "Wide flat ribbons hold thick cream sauce better than thin spaghetti.",
        swap: "Penne, tagliatelle, or linguine all work great.",
      },
      {
        ingredient: "Freshly grated Parmesan",
        why: "Melts into a velvety sauce; pre-shredded bagged cheese has anti-caking starch that can turn grainy.",
        swap: "Grana Padano or half Parmesan, half Pecorino.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "How do I keep the Alfredo sauce from turning oily or grainy?",
        a: "Take the pan off high heat before stirring in the parmesan, and use a splash of starchy pasta cooking water to emulsify the sauce.",
      },
      {
        group: "Ingredients & Swaps",
        q: "Can I add broccoli or spinach?",
        a: "Yes! Blanch broccoli florets with the pasta for the last 2 minutes, or wilt baby spinach straight into the hot sauce.",
      },
      {
        group: "Cooking & Storage",
        q: "How long does Chicken Alfredo keep?",
        a: "Store in the fridge up to 3 days. Reheat gently on the stove with a splash of milk or cream.",
      },
    ],
    serveWith: [
      { slug: "caesar-salad", note: "Crisp romaine cuts through the rich Alfredo" },
      { slug: "greek-salad", note: "Bright, tangy side salad" },
      { slug: "tiramisu", note: "Classic Italian-inspired dessert" },
    ],
  },

  "lava-cake": {
    ingredientsImage: {
      src: "/images/steps/lava-cake-ingredients.jpg",
      alt: "Chocolate lava cake ingredients: dark chocolate squares, butter, eggs, egg yolks, sugar, flour and buttered ramekins",
      caption: "Butter the ramekins thoroughly so the molten cakes turn out cleanly.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/lava-cake-cooking.jpg",
        alt: "Glossy dark chocolate lava cake batter being poured into buttered cocoa-dusted ramekins",
        caption: "Fill the prepared ramekins about three-quarters full before baking.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Dark chocolate (70%)",
        why: "Gives deep, rich cocoa flavour and a glossy molten centre.",
        swap: "Semi-sweet chocolate works if you prefer a sweeter cake; avoid milk chocolate as it can be overly sweet.",
      },
      {
        ingredient: "Egg + extra egg yolk",
        why: "The extra yolk makes the molten centre custardy and rich.",
        swap: "Room-temperature eggs whisk faster and bake more evenly.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "How do I know when to pull lava cakes out of the oven?",
        a: "The edges should look set and slightly pulled from the ramekin, while the very centre still jiggles softly when nudged (usually 11–13 minutes).",
      },
      {
        group: "General",
        q: "Can I prep the batter ahead for a dinner party?",
        a: "Yes — fill the buttered ramekins, cover, and refrigerate up to 24 hours ahead. Add 1–2 extra minutes to the baking time straight from the fridge.",
      },
      {
        group: "Ingredients & Swaps",
        q: "What if I don't have ramekins?",
        a: "A standard 6-cup muffin tin (well-buttered and dusted with cocoa powder) works well — check 2 minutes early.",
      },
    ],
    serveWith: [
      { slug: "garlic-pasta", note: "Fast 15-minute main before a showstopper dessert" },
      { slug: "salmon", note: "Light dinner that leaves room for chocolate" },
      { slug: "chicken-alfredo", note: "Date-night dinner & dessert combo" },
    ],
  },

  "caesar-salad": {
    ingredientsImage: {
      src: "/images/steps/caesar-salad-ingredients.jpg",
      alt: "Chicken Caesar salad ingredients: chicken breasts, romaine lettuce, shaved parmesan, croutons, olive oil and Caesar dressing",
      caption: "Crisp romaine leaves and freshly shaved parmesan make all the difference.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/caesar-salad-cooking.jpg",
        alt: "Golden seared chicken breasts sliced on a board beside tossed romaine Caesar salad",
        caption: "Rest the seared chicken briefly before slicing so the juices stay inside.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Romaine lettuce",
        why: "Sturdy, crisp ribs hold creamy dressing without wilting immediately.",
        swap: "Cos lettuce or baby gem lettuce.",
      },
      {
        ingredient: "Shaved Parmesan",
        why: "Adds salty, nutty punch in every bite.",
        swap: "Grana Padano or aged Asiago.",
      },
    ],
    faq: [
      {
        group: "General",
        q: "Can I prep Chicken Caesar Salad for lunchboxes?",
        a: "Keep the dressing and croutons in separate containers and toss right before eating so the lettuce and croutons stay crunchy.",
      },
      {
        group: "Ingredients & Swaps",
        q: "How can I make it vegetarian?",
        a: "Skip the chicken and add crispy roasted chickpeas or a soft-boiled egg.",
      },
    ],
    serveWith: [
      { slug: "pizza", note: "Classic pizzeria pairing" },
      { slug: "bolognese", note: "Fresh crunch next to rich meat sauce" },
      { slug: "tomato-soup", note: "Soup and salad lunch combo" },
    ],
  },

  pizza: {
    ingredientsImage: {
      src: "/images/steps/pizza-ingredients.jpg",
      alt: "Margherita pizza ingredients: flour, instant yeast, olive oil, tomato passata, fresh mozzarella and basil leaves",
      caption: "Just a handful of simple Italian pantry staples.",
    },
    stepImages: [
      {
        stepIndex: 3,
        src: "/images/steps/pizza-cooking.jpg",
        alt: "Hand-stretched pizza dough topped with tomato passata, torn mozzarella and fresh basil on parchment",
        caption: "Go light on the tomato sauce and tear the mozzarella so the crust bakes crisp.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Instant yeast",
        why: "Mixes straight into the flour with no blooming step needed.",
        swap: "Active dry yeast works too — dissolve it in the warm water for 5 minutes first.",
      },
      {
        ingredient: "Tomato passata",
        why: "Smooth, uncooked tomato sauce concentrates in the hot oven without watering down the crust.",
        swap: "Crushed tomatoes blended briefly with a pinch of salt and oregano.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "How do I get a crispier pizza base in a home oven?",
        a: "Preheat your baking tray or pizza stone inside the oven at maximum heat (240–250°C) for 15 minutes before sliding the pizza on.",
      },
      {
        group: "General",
        q: "Can I freeze the pizza dough?",
        a: "Yes — after the first rise, wrap tightly in oiled cling wrap and freeze up to 3 months. Thaw overnight in the fridge.",
      },
    ],
    serveWith: [
      { slug: "caesar-salad", note: "Crisp salad alongside hot Margherita pizza" },
      { slug: "bbq-wings", note: "Game-night / pizza-night crowd pleaser" },
      { slug: "tiramisu", note: "Classic Italian finish" },
    ],
  },

  salmon: {
    ingredientsImage: {
      src: "/images/steps/salmon-ingredients.jpg",
      alt: "Grilled lemon salmon ingredients: fresh salmon fillets, lemon halves, olive oil, garlic powder, salt, pepper and dill",
      caption: "Pat the salmon fillets dry so they sear with a golden crust.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/salmon-cooking.jpg",
        alt: "Two salmon fillets searing in a hot skillet with olive oil, garlic and fresh lemon slices",
        caption: "Sear undisturbed until golden before flipping so the fish doesn't stick.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Salmon fillets",
        why: "Rich omega-3 fats keep the fish moist even under high heat.",
        swap: "Ocean trout or Arctic char cook in the exact same time.",
      },
      {
        ingredient: "Fresh lemon",
        why: "Bright acidity cuts through the richness of the salmon.",
        swap: "Lime or a splash of white wine vinegar if out of lemons.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "How do I stop salmon skin from sticking to the pan?",
        a: "Pat the skin completely dry with paper towels, heat the oil until shimmering, and press the fillet gently for 15 seconds when it hits the pan.",
      },
      {
        group: "Cooking & Storage",
        q: "How do I know when salmon is cooked?",
        a: "It flakes easily with a fork and reaches 63°C/145°F at the thickest part (or ~52°C for medium-rare if preferred).",
      },
    ],
    serveWith: [
      { slug: "garlic-pasta", note: "Serve the salmon right over creamy garlic pasta" },
      { slug: "greek-salad", note: "Mediterranean lemon & feta pairing" },
      { slug: "hot-honey-cottage-cheese-sweet-potato-bowl", note: "Extra hearty roasted veggie side" },
    ],
  },

  muffins: {
    ingredientsImage: {
      src: "/images/steps/muffins-ingredients.jpg",
      alt: "Blueberry muffin ingredients: flour, sugar, baking powder, milk, eggs, melted butter and fresh blueberries",
      caption: "Toss the blueberries in a teaspoon of flour so they stay suspended while baking.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/muffins-cooking.jpg",
        alt: "Thick blueberry muffin batter spooned into a lined 12-cup muffin tin",
        caption: "Fill the cases evenly and dot a few extra blueberries on top.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Blueberries",
        why: "Burst into jammy pockets during baking.",
        swap: "Frozen blueberries work great — toss them straight from frozen with 1 tsp flour so they don't sink or streak.",
      },
      {
        ingredient: "Baking powder",
        why: "Gives tall, domed bakery-style muffin tops.",
        swap: "Self-raising flour can replace plain flour + baking powder in equal weight.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "How do I keep blueberries from sinking to the bottom?",
        a: "Toss the berries in 1 teaspoon of flour before folding them gently into the thick batter.",
      },
      {
        group: "Cooking & Storage",
        q: "How long do blueberry muffins stay fresh?",
        a: "Keep in an airtight container lined with a paper towel for 3 days at room temperature, or freeze up to 3 months.",
      },
    ],
    serveWith: [
      { slug: "avocado-toast", note: "Sweet + savoury breakfast duo" },
      { slug: "pancakes", note: "Weekend brunch spread" },
      { slug: "banana-bread", note: "Bake both for weekly snacks" },
    ],
  },

  tacos: {
    ingredientsImage: {
      src: "/images/steps/tacos-ingredients.jpg",
      alt: "Beef taco ingredients: ground beef, diced onion, paprika, cumin, chilli powder, garlic powder, taco shells, lettuce and tomatoes",
      caption: "Warm pantry spices build deep taco flavour without packaged seasoning.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/tacos-cooking.jpg",
        alt: "Spiced ground beef browning in a skillet with onions and taco spices",
        caption: "Simmer the spiced beef briefly so every bite is juicy and coated.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Ground beef + warm spices",
        why: "Paprika, cumin, and chilli powder build smoky taco flavour in 10 minutes without packaged seasoning.",
        swap: "Use ground turkey, chicken, or black beans + mushrooms.",
      },
    ],
    faq: [
      {
        group: "General",
        q: "Soft tortillas or crunchy shells?",
        a: "Both work! Warm corn or flour tortillas in a dry skillet for 15 seconds per side so they stay pliable.",
      },
      {
        group: "Cooking & Storage",
        q: "Can I freeze the cooked taco meat?",
        a: "Yes — cool completely and freeze in zip-top bags for up to 3 months for instant weeknight tacos.",
      },
    ],
    serveWith: [
      { slug: "greek-salad", note: "Fresh, crunchy veggie side" },
      { slug: "sushi-tacos", note: "Fun taco-night mashup" },
      { slug: "choc-chip-cookies", note: "Easy crowd-pleasing dessert" },
    ],
  },

  "tomato-soup": {
    ingredientsImage: {
      src: "/images/steps/tomato-soup-ingredients.jpg",
      alt: "Creamy tomato soup ingredients: chopped ripe tomatoes, diced onion, garlic cloves, olive oil, vegetable stock and fresh basil",
      caption: "Tinned ripe tomatoes + fresh aromatics give consistent rich flavour year-round.",
    },
    stepImages: [
      {
        stepIndex: 3,
        src: "/images/steps/tomato-soup-cooking.jpg",
        alt: "Rich red tomato soup simmering in a Dutch oven pot being blended smooth with an immersion blender",
        caption: "Blend until silky smooth right in the pot before serving.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Tinned chopped tomatoes",
        why: "Picked ripe and packed in juice, giving consistent rich tomato flavour year-round.",
        swap: "San Marzano whole peeled tomatoes crushed by hand, or fresh vine tomatoes roasted first.",
      },
      {
        ingredient: "Pinch of sugar",
        why: "Balances tomato acidity without making the soup taste sweet.",
        swap: "A splash of balsamic vinegar or 1/2 grated carrot simmered with the onion.",
      },
    ],
    faq: [
      {
        group: "Ingredients & Swaps",
        q: "Can I make this tomato soup dairy-free?",
        a: "Yes — skip cream or use a swirl of coconut milk or olive oil at the end.",
      },
      {
        group: "Cooking & Storage",
        q: "Does tomato soup freeze well?",
        a: "Extremely well! Freeze before adding any cream garnish for up to 3 months.",
      },
    ],
    serveWith: [
      { slug: "grilled-cheese", note: "The ultimate dipping companion" },
      { slug: "caesar-salad", note: "Classic soup & salad lunch" },
      { slug: "banana-bread", note: "Cosy afternoon treat after lunch" },
    ],
  },

  "banana-bread": {
    ingredientsImage: {
      src: "/images/steps/banana-bread-ingredients.jpg",
      alt: "Banana bread ingredients: very ripe spotty bananas, melted butter, brown sugar, egg, vanilla, flour and baking soda",
      caption: "The spottier the bananas, the sweeter and more fragrant the loaf.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/banana-bread-cooking.jpg",
        alt: "Thick mashed-banana bread batter poured into a parchment-lined loaf tin",
        caption: "Line the tin with parchment overhang so the baked loaf lifts out easily.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Very ripe (spotty) bananas",
        why: "More natural sugar and moisture — yellow bananas won't give the same rich banana flavour.",
        swap: "Speed-ripen yellow bananas in a 150°C/300°F oven for 15 minutes until skins turn black.",
      },
      {
        ingredient: "Melted butter",
        why: "Adds rich nutty flavour and keeps the crumb tender for days.",
        swap: "Neutral vegetable oil or melted coconut oil works too.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "Why did my banana bread sink in the middle?",
        a: "Either too much moisture from extra-large bananas or opening the oven door too early. Always test the centre with a skewer before pulling.",
      },
      {
        group: "Ingredients & Swaps",
        q: "Can I add walnuts or chocolate chips?",
        a: "Yes — fold in 1/2 cup chopped walnuts, pecans, or dark chocolate chips before pouring into the tin.",
      },
    ],
    serveWith: [
      { slug: "french-toast", note: "Cosy weekend breakfast table" },
      { slug: "muffins", note: "More grab-and-go baking" },
      { slug: "avocado-toast", note: "Savoury breakfast before a sweet slice" },
    ],
  },

  "avocado-toast": {
    ingredientsImage: {
      src: "/images/steps/avocado-toast-ingredients.jpg",
      alt: "Avocado toast ingredients: thick sourdough slices, ripe avocado, eggs, fresh lemon, chilli flakes, salt and pepper",
      caption: "Fresh lemon keeps the avocado bright green and cuts the richness.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/avocado-toast-cooking.jpg",
        alt: "Toasted sourdough spread with mashed avocado beside a sunny-side-up egg frying in a skillet",
        caption: "Toast the sourdough crisp while frying the egg to your liking.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Thick sourdough",
        why: "Chewy crust holds creamy avocado and runny egg without turning soggy.",
        swap: "Any crusty whole-grain or rye bread.",
      },
      {
        ingredient: "Fresh lemon juice",
        why: "Brightens the avocado and slows down browning.",
        swap: "Lime juice or a drizzle of good balsamic glaze.",
      },
    ],
    faq: [
      {
        group: "General",
        q: "How do I pick a ripe avocado?",
        a: "Give it a gentle squeeze near the stem — it should yield slightly without feeling mushy.",
      },
      {
        group: "Ingredients & Swaps",
        q: "What toppings pair best?",
        a: "Crumbled feta, chilli flakes, everything bagel seasoning, microgreens, or crispy bacon.",
      },
    ],
    serveWith: [
      { slug: "pancakes", note: "Sweet + savoury brunch combo" },
      { slug: "muffins", note: "Quick morning pairing" },
      { slug: "tomato-soup", note: "Light lunch upgrade" },
    ],
  },

  bolognese: {
    ingredientsImage: {
      src: "/images/steps/bolognese-ingredients.jpg",
      alt: "Spaghetti Bolognese ingredients: dry spaghetti, ground beef, diced onion and carrots, garlic, olive oil and crushed tomatoes",
      caption: "Finely diced onion and carrot add natural sweetness to balance the tomatoes.",
    },
    stepImages: [
      {
        stepIndex: 3,
        src: "/images/steps/bolognese-cooking.jpg",
        alt: "Rich beef Bolognese sauce simmering in a heavy pot beside boiling spaghetti",
        caption: "Let the sauce simmer gently until thick, glossy, and deeply savoury.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Onion + finely chopped carrot (soffritto)",
        why: "Natural sweetness balances the acidity of tomatoes without needing sugar.",
        swap: "Add a finely diced celery stalk if you have one on hand.",
      },
      {
        ingredient: "Ground beef",
        why: "Deep beefy richness that coats every strand of spaghetti.",
        swap: "Half beef, half pork mince makes an even richer traditional ragù.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "Why simmer Bolognese for longer?",
        a: "Even 20–30 minutes lets the tomato acidity mellow and the beef absorb the aromatics. If you have 45 minutes, it gets even better.",
      },
      {
        group: "Cooking & Storage",
        q: "Can I freeze Bolognese sauce?",
        a: "Yes — freeze the sauce alone (without pasta) in portions for up to 3 months.",
      },
    ],
    serveWith: [
      { slug: "caesar-salad", note: "Crisp greens alongside rich pasta" },
      { slug: "greek-salad", note: "Bright, fresh contrast" },
      { slug: "tiramisu", note: "Classic Italian dinner & dessert" },
    ],
  },

  "french-toast": {
    ingredientsImage: {
      src: "/images/steps/french-toast-ingredients.jpg",
      alt: "French toast ingredients: thick brioche slices, eggs, milk, sugar, vanilla, cinnamon and fresh berries",
      caption: "Thick brioche soaks up the cinnamon-vanilla custard without falling apart.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/french-toast-cooking.jpg",
        alt: "Custard-dipped brioche slices sizzling in melted butter in a skillet",
        caption: "Cook over medium-low heat so the outside turns golden while the centre sets.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Thick brioche or white bread",
        why: "Day-old thick slices soak up the custard without falling apart in the pan.",
        swap: "Challah or thick-cut sourdough.",
      },
      {
        ingredient: "Cinnamon + vanilla",
        why: "Gives warm bakery aroma as the butter hits the pan.",
        swap: "Add a pinch of nutmeg or orange zest for holiday brunch.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "How do I keep French toast from getting soggy in the middle?",
        a: "Dip each slice for just 3–5 seconds per side (don't soak), and cook over medium-low heat so the egg cooks through.",
      },
      {
        group: "General",
        q: "How do I keep batches warm for a crowd?",
        a: "Place cooked slices on a wire rack over a baking sheet in a 95°C/200°F oven while you finish the rest.",
      },
    ],
    serveWith: [
      { slug: "avocado-toast", note: "Balance sweet berries with savoury eggs" },
      { slug: "muffins", note: "Easy brunch buffet addition" },
      { slug: "banana-bread", note: "Warm loaf on the side" },
    ],
  },

  "bbq-wings": {
    ingredientsImage: {
      src: "/images/steps/bbq-wings-ingredients.jpg",
      alt: "BBQ chicken wings ingredients: chicken wings, baking powder, smoked paprika, garlic powder, salt, pepper and BBQ sauce",
      caption: "Baking powder is the secret to oven-baked wings that crisp up like fried.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/bbq-wings-cooking.jpg",
        alt: "Seasoned chicken wings arranged in a single layer on a wire rack over a baking tray",
        caption: "Space the wings on a wire rack so hot air circulates all around them.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Baking powder (not baking soda!)",
        why: "Raises the skin's pH and dries the surface so oven-baked wings turn shatteringly crisp.",
        swap: "Use aluminium-free baking powder so there's zero metallic aftertaste.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "Can I make these wings in an air fryer?",
        a: "Yes — air fry at 190°C/375°F for 20–22 minutes, flipping halfway, then toss in BBQ sauce.",
      },
      {
        group: "Cooking & Storage",
        q: "When should I toss the wings in BBQ sauce?",
        a: "Toss right after they come out crisp, or brush and broil 2 minutes for a sticky glaze.",
      },
    ],
    serveWith: [
      { slug: "pizza", note: "Ultimate party / game-night combo" },
      { slug: "caesar-salad", note: "Cool, crisp crunch next to smoky wings" },
      { slug: "choc-chip-cookies", note: "Easy crowd dessert" },
    ],
  },

  tiramisu: {
    ingredientsImage: {
      src: "/images/steps/tiramisu-ingredients.jpg",
      alt: "Classic tiramisu ingredients: mascarpone cheese, heavy cream, sugar, vanilla, cooled espresso, ladyfingers and cocoa powder",
      caption: "Use cooled strong espresso so the ladyfingers don't turn mushy.",
    },
    stepImages: [
      {
        stepIndex: 3,
        src: "/images/steps/tiramisu-cooking.jpg",
        alt: "Coffee-dipped ladyfingers layered in a dish with whipped mascarpone cream smoothed on top",
        caption: "A quick 1-second dip per side is all the ladyfingers need.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Mascarpone + double cream",
        why: "Creates an ultra-silky, light mousse without needing raw egg whites.",
        swap: "Full-fat cream cheese beaten smooth with 2 tbsp extra cream works in a pinch.",
      },
      {
        ingredient: "Savoiardi (ladyfingers)",
        why: "Dry sponge biscuits absorb espresso in 1 second without turning mushy.",
        swap: "Avoid soft cake-style ladyfingers — dip those even more briefly.",
      },
    ],
    faq: [
      {
        group: "General",
        q: "How long does Tiramisu need to chill?",
        a: "At least 4 hours, though overnight in the fridge gives the cleanest slices and deepest coffee flavour.",
      },
      {
        group: "Ingredients & Swaps",
        q: "Can I make it alcohol-free / kid-friendly?",
        a: "Yes — use decaf coffee or strong hot chocolate instead of espresso.",
      },
    ],
    serveWith: [
      { slug: "bolognese", note: "Traditional Italian dinner pairing" },
      { slug: "pizza", note: "Easy make-ahead dessert for pizza night" },
      { slug: "marry-me-chicken-pasta", note: "Restaurant-style dinner at home" },
    ],
  },

  "greek-salad": {
    ingredientsImage: {
      src: "/images/steps/greek-salad-ingredients.jpg",
      alt: "Greek salad ingredients: ripe tomatoes, cucumber, green bell pepper, red onion, block feta, Kalamata olives, olive oil and oregano",
      caption: "Chunky cuts and block feta give authentic taverna texture.",
    },
    stepImages: [
      {
        stepIndex: 1,
        src: "/images/steps/greek-salad-cooking.jpg",
        alt: "Freshly cut tomato wedges, cucumber slices, red onion and olives tossed in a ceramic bowl with olive oil",
        caption: "Toss the vegetables with olive oil and oregano first, then crown with feta.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Block feta",
        why: "Creamier and less salty than pre-crumbled feta, and holds up cleanly in chunks.",
        swap: "Goat's cheese or halloumi slices grilled until golden.",
      },
      {
        ingredient: "Kalamata olives",
        why: "Briny, fruity depth that defines authentic Greek salad.",
        swap: "Green Sicilian olives or capers.",
      },
    ],
    faq: [
      {
        group: "General",
        q: "Can I make Greek salad ahead?",
        a: "Chop the veggies ahead, but add the dressing and feta right before serving so the cucumbers stay crisp.",
      },
      {
        group: "Ingredients & Swaps",
        q: "How do I turn this into a full meal?",
        a: "Top with grilled lemon salmon, seared chicken breast, or a tin of chickpeas.",
      },
    ],
    serveWith: [
      { slug: "salmon", note: "Fresh Mediterranean dinner" },
      { slug: "pizza", note: "Crisp salad on pizza night" },
      { slug: "tacos", note: "Bright crunchy side" },
    ],
  },

  "grilled-cheese": {
    ingredientsImage: {
      src: "/images/steps/grilled-cheese-ingredients.jpg",
      alt: "Grilled cheese ingredients: thick sourdough slices, grated cheddar, grated mozzarella, butter and mayonnaise",
      caption: "Cheddar brings sharp flavour while mozzarella gives that gooey stretch.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/grilled-cheese-cooking.jpg",
        alt: "Buttered sourdough grilled cheese sandwich sizzling in a cast-iron skillet with melted cheese",
        caption: "Cook low and slow so the cheese melts completely before the bread browns.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Cheddar + Mozzarella",
        why: "Cheddar brings sharp flavour while mozzarella gives that classic gooey cheese pull.",
        swap: "Gruyère, Gouda, or Havarti all melt like a dream.",
      },
      {
        ingredient: "Thin swipe of mayo on the outside",
        why: "Higher smoke point than butter alone — gives an even, golden, edge-to-edge crunch.",
        swap: "Use softened salted butter if you prefer classic buttery flavour.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "Why does my bread burn before the cheese melts?",
        a: "Heat is too high! Cook over medium-low with a lid loosely on the pan for the first 2 minutes to trap heat and melt the cheese.",
      },
    ],
    serveWith: [
      { slug: "tomato-soup", note: "The classic comfort-food pairing" },
      { slug: "caesar-salad", note: "Crisp green side" },
      { slug: "choc-chip-cookies", note: "Quick treat after lunch" },
    ],
  },

  "choc-chip-cookies": {
    ingredientsImage: {
      src: "/images/steps/choc-chip-cookies-ingredients.jpg",
      alt: "Chocolate chip cookie ingredients: melted butter, brown sugar, white sugar, egg, egg yolk, vanilla, flour, baking soda and chocolate chips",
      caption: "Brown sugar + an extra egg yolk keep the centres soft and chewy.",
    },
    stepImages: [
      {
        stepIndex: 3,
        src: "/images/steps/choc-chip-cookies-cooking.jpg",
        alt: "Scooped chocolate chip cookie dough balls spaced on a parchment-lined baking tray",
        caption: "Leave plenty of space between scoops so the cookies spread evenly.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Brown + white sugar",
        why: "Brown sugar gives chewy, caramelised centres; white sugar gives crisp golden edges.",
        swap: "Dark brown sugar makes them even deeper and fudgier.",
      },
      {
        ingredient: "Egg + extra egg yolk",
        why: "The extra yolk adds richness and chewiness without making the cookie cakey.",
        swap: "Chill the dough 30 minutes if your kitchen is warm.",
      },
    ],
    faq: [
      {
        group: "Cooking & Storage",
        q: "How do I get soft, chewy cookies?",
        a: "Pull them out when the edges are golden and the centres still look slightly pale and soft — they finish setting on the hot tray.",
      },
      {
        group: "General",
        q: "Can I freeze cookie dough balls?",
        a: "Yes! Scoop onto a tray, freeze solid, then store in a bag for up to 3 months. Bake from frozen, adding 1–2 minutes.",
      },
    ],
    serveWith: [
      { slug: "beef-burger", note: "Classic diner-style meal & dessert" },
      { slug: "bbq-wings", note: "Easy party dessert" },
      { slug: "grilled-cheese", note: "Cosy comfort-food combo" },
    ],
  },

  "hot-honey-cottage-cheese-sweet-potato-bowl": {
    ingredientsImage: {
      src: "/images/steps/hot-honey-bowl-ingredients.jpg",
      alt: "Hot honey sweet potato bowl ingredients: cubed sweet potatoes, olive oil, smoked paprika, garlic powder, cottage cheese, avocado and hot honey",
      caption: "Sweet caramelised potatoes, cool high-protein cottage cheese, and spicy honey.",
    },
    stepImages: [
      {
        stepIndex: 2,
        src: "/images/steps/hot-honey-bowl-cooking.jpg",
        alt: "Spiced sweet potato cubes roasting on a parchment-lined sheet pan with golden caramelised edges",
        caption: "Spread the cubes in a single layer so they roast crisp instead of steaming.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Sweet potatoes",
        why: "Roast into caramelised, tender cubes that pair with spicy hot honey.",
        swap: "Butternut pumpkin/squash works in the same roasting time.",
      },
      {
        ingredient: "Cottage cheese",
        why: "High-protein, cool creamy base that balances the warm spiced sweet potato.",
        swap: "Greek yogurt or whipped ricotta.",
      },
    ],
    faq: [
      {
        group: "General",
        q: "Can I meal-prep these bowls?",
        a: "Yes — roast the sweet potatoes and prep the toppings ahead, then assemble with cold cottage cheese and drizzle hot honey right before eating.",
      },
      {
        group: "Ingredients & Swaps",
        q: "What if I don't have hot honey?",
        a: "Warm 2 tbsp regular honey with 1/4 tsp chilli flakes or a dash of sriracha.",
      },
    ],
    serveWith: [
      { slug: "salmon", note: "Add seared salmon for extra protein" },
      { slug: "greek-salad", note: "Fresh cucumber crunch on the side" },
      { slug: "avocado-toast", note: "Great healthy brunch/lunch rotation" },
    ],
  },

  "marry-me-chicken-pasta": {
    ingredientsImage: {
      src: "/images/steps/marry-me-chicken-pasta-ingredients.jpg",
      alt: "Marry Me Chicken Pasta ingredients: chicken breasts, penne pasta, sun-dried tomatoes, heavy cream, parmesan, garlic and fresh basil",
      caption: "Sun-dried tomatoes and parmesan build a rich restaurant-style sauce in one pan.",
    },
    stepImages: [
      {
        stepIndex: 3,
        src: "/images/steps/marry-me-chicken-pasta-cooking.jpg",
        alt: "Golden seared chicken simmering in creamy sun-dried tomato parmesan sauce with penne pasta",
        caption: "Simmer the pasta right in the creamy sun-dried tomato sauce so it coats every tube.",
      },
    ],
    ingredientNotes: [
      {
        ingredient: "Sun-dried tomatoes + cream + parmesan",
        why: "Creates a tangy, rich, restaurant-worthy sauce in one pan.",
        swap: "Use oil-packed sun-dried tomatoes — a spoonful of their herby oil adds extra flavour.",
      },
      {
        ingredient: "Penne pasta",
        why: "Ridges and tubes catch the creamy tomato-garlic sauce in every bite.",
        swap: "Rigatoni, fusilli, or fettuccine.",
      },
    ],
    faq: [
      {
        group: "Ingredients & Swaps",
        q: "Can I add spinach or kale?",
        a: "Yes — stir 2 handfuls of baby spinach into the hot sauce right before tossing in the pasta.",
      },
      {
        group: "Cooking & Storage",
        q: "How do I reheat leftovers?",
        a: "Warm gently in a skillet or microwave with 1–2 tbsp chicken stock or milk so the cream sauce stays silky.",
      },
    ],
    serveWith: [
      { slug: "caesar-salad", note: "Crisp salad to balance the rich cream sauce" },
      { slug: "greek-salad", note: "Light, bright side" },
      { slug: "tiramisu", note: "Make-ahead date-night dessert" },
    ],
  },
};

export function getRecipeExtra(slug: string): RecipeExtra | null {
  return RECIPE_EXTRAS[slug] || null;
}
