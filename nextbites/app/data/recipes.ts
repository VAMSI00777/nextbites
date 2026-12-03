// app/data/recipes.ts
export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: string;
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

// in app/data/recipes.ts
export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}


export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Fresh mozzarella",
      "Fresh basil"
    ],
    steps: [
      "Stretch the pizza dough into a round base.",
      "Spread tomato sauce over the dough.",
      "Add fresh mozzarella cheese.",
      "Bake until the crust is crispy.",
      "Add fresh basil and serve."
    ]
  },
  {
    id: "cold-brew",
    title: "Cold Brew Coffee",
    emoji: "☕",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "Coffee grounds",
      "Cold water",
      "Ice cubes",
      "Milk"
    ],
    steps: [
      "Add coffee grounds to a container.",
      "Pour cold water over them.",
      "Let it steep for 12 hours.",
      "Strain the coffee.",
      "Serve with ice and milk."
    ]
  }
]
