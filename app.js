const recipes = [
  { id: 1, title: "Spaghetti Carbonara", time: 25, difficulty: "easy", description: "Creamy pasta" },
  { id: 2, title: "Chicken Tikka Masala", time: 45, difficulty: "medium", description: "Spiced curry" },
  { id: 3, title: "Croissants", time: 180, difficulty: "hard", description: "French pastry" }
];

const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll(".filters button");
const sortButtons = document.querySelectorAll(".sorts button");

let currentFilter = "all";
let currentSort = "none";

const createRecipeCard = (recipe) => `
  <div class="recipe-card">
    <h3>${recipe.title}</h3>
    <p>${recipe.time} min | ${recipe.difficulty}</p>
    <p>${recipe.description}</p>
  </div>
`;

const filterRecipes = (recipes, filter) => {
  if (filter === "all") return recipes;
  if (filter === "quick") return recipes.filter(r => r.time <= 30);
  return recipes.filter(r => r.difficulty === filter);
};

const sortRecipes = (recipes, sort) => {
  if (sort === "name") return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "time") return [...recipes].sort((a, b) => a.time - b.time);
  return recipes;
};

const renderRecipes = (list) => {
  recipeContainer.innerHTML = list.map(createRecipeCard).join("");
};

const updateDisplay = () => {
  renderRecipes(sortRecipes(filterRecipes(recipes, currentFilter), currentSort));
};

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    updateDisplay();
  });
});

sortButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    sortButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentSort = btn.dataset.sort;
    updateDisplay();
  });
});

updateDisplay();
