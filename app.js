const recipes = [
  {
    id: 1,
    title: "Classic Spaghetti Carbonara",
    time: 25,
    difficulty: "easy",
    description: "A creamy Italian pasta dish made with eggs and cheese."
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    time: 45,
    difficulty: "medium",
    description: "Tender chicken in a creamy spiced tomato sauce."
  },
  {
    id: 3,
    title: "Homemade Croissants",
    time: 180,
    difficulty: "hard",
    description: "Buttery flaky French pastries."
  }
];

const recipeContainer = document.querySelector("#recipe-container");

const createRecipeCard = (recipe) => `
  <div class="recipe-card">
    <h3>${recipe.title}</h3>
    <div class="recipe-meta">
      <span>⏱ ${recipe.time} min</span>
      <span class="difficulty ${recipe.difficulty}">
        ${recipe.difficulty}
      </span>
    </div>
    <p>${recipe.description}</p>
  </div>
`;

const renderRecipes = (list) => {
  recipeContainer.innerHTML = list.map(createRecipeCard).join("");
};

renderRecipes(recipes);
