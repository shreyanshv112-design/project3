// Recipe Data Array
const recipes = [
  {
    id: 1,
    title: "Spaghetti Aglio e Olio",
    time: 20,
    difficulty: "easy",
    description: "A quick Italian pasta with garlic, olive oil, and chili flakes.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Chicken Curry",
    time: 45,
    difficulty: "medium",
    description: "A flavorful curry with tender chicken simmered in spices.",
    category: "curry"
  },
  {
    id: 3,
    title: "Beef Wellington",
    time: 90,
    difficulty: "hard",
    description: "Classic dish with beef tenderloin wrapped in puff pastry.",
    category: "main course"
  },
  {
    id: 4,
    title: "Caesar Salad",
    time: 15,
    difficulty: "easy",
    description: "Crisp romaine lettuce with creamy Caesar dressing and croutons.",
    category: "salad"
  },
  {
    id: 5,
    title: "Vegetable Stir Fry",
    time: 25,
    difficulty: "medium",
    description: "Colorful veggies tossed in soy sauce and sesame oil.",
    category: "vegetarian"
  },
  {
    id: 6,
    title: "Lamb Biryani",
    time: 75,
    difficulty: "hard",
    description: "Fragrant rice dish layered with spiced lamb and saffron.",
    category: "rice"
  },
  {
    id: 7,
    title: "Tomato Soup",
    time: 30,
    difficulty: "easy",
    description: "Smooth and tangy tomato soup served with bread.",
    category: "soup"
  },
  {
    id: 8,
    title: "Lasagna",
    time: 65,
    difficulty: "hard",
    description: "Layered pasta with meat sauce, béchamel, and cheese.",
    category: "pasta"
  }
];

// DOM Selection
const recipeContainer = document.querySelector("#recipe-container");

// Function to Create Recipe Card
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

// Function to Render Recipes
const renderRecipes = (recipesArray) => {
  recipeContainer.innerHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join('');
};

// Initialize App
renderRecipes(recipes);