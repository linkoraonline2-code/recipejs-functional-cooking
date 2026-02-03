// ------------------ RecipeJS App (IIFE) ------------------
const RecipeApp = (() => {
  console.log("RecipeApp initializing...");

  // ------------------ Recipe Data ------------------
  const recipes = [
    {
      id: 1,
      title: "Classic Spaghetti Carbonara",
      time: 25,
      difficulty: "easy",
      description: "A creamy Italian pasta dish.",
      category: "pasta",
      ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta", "Black pepper"],
      steps: [
        "Boil pasta",
        "Cook pancetta",
        {
          text: "Prepare sauce",
          substeps: ["Beat eggs with parmesan", "Mix with pancetta"]
        },
        "Combine pasta with sauce",
        "Serve hot"
      ]
    },
    {
      id: 2,
      title: "Chicken Tikka Masala",
      time: 45,
      difficulty: "medium",
      description: "Tender chicken in spiced sauce.",
      category: "curry",
      ingredients: ["Chicken", "Yogurt", "Garam masala", "Tomato puree", "Cream"],
      steps: [
        "Marinate chicken",
        "Cook chicken in oven",
        {
          text: "Prepare sauce",
          substeps: [
            "Sauté onions and garlic",
            "Add tomato puree",
            "Add cream and spices"
          ]
        },
        "Combine chicken with sauce",
        "Garnish and serve"
      ]
    }
  ];

  // ------------------ DOM Elements ------------------
  const recipeContainer = document.querySelector("#recipe-container");
  const filterButtons = document.querySelectorAll(".filters button");
  const sortButtons = document.querySelectorAll(".sorts button");

  // ------------------ App State ------------------
  let currentFilter = "all";
  let currentSort = "none";

  // ------------------ Recursive Steps Renderer ------------------
  const renderSteps = (steps, level = 0) => {
    let html = "<ol>";
    steps.forEach(step => {
      if (typeof step === "string") {
        html += `<li style="margin-left:${level * 20}px">${step}</li>`;
      } else {
        html += `<li style="margin-left:${level * 20}px">${step.text}`;
        html += renderSteps(step.substeps, level + 1);
        html += "</li>";
      }
    });
    html += "</ol>";
    return html;
  };

  // ------------------ Recipe Card ------------------
  const createRecipeCard = recipe => `
    <div class="recipe-card">
      <h3>${recipe.title}</h3>
      <p>${recipe.time} min | ${recipe.difficulty}</p>
      <p>${recipe.description}</p>

      <button class="toggle-btn" data-id="${recipe.id}" data-type="steps">
        Show Steps
      </button>
      <button class="toggle-btn" data-id="${recipe.id}" data-type="ingredients">
        Show Ingredients
      </button>

      <div class="steps-container" data-id="${recipe.id}">
        ${renderSteps(recipe.steps)}
      </div>

      <div class="ingredients-container" data-id="${recipe.id}">
        <ul>
          ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  // ------------------ Filter & Sort ------------------
  const filterRecipes = (list, filter) => {
    if (filter === "all") return list;
    if (filter === "quick") return list.filter(r => r.time <= 30);
    return list.filter(r => r.difficulty === filter);
  };

  const sortRecipes = (list, sort) => {
    if (sort === "name") return [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "time") return [...list].sort((a, b) => a.time - b.time);
    return list;
  };

  // ------------------ Render ------------------
  const updateDisplay = () => {
    const filtered = filterRecipes(recipes, currentFilter);
    const sorted = sortRecipes(filtered, currentSort);
    recipeContainer.innerHTML = sorted.map(createRecipeCard).join("");
  };

  // ------------------ Events ------------------
  recipeContainer.addEventListener("click", e => {
    if (!e.target.classList.contains("toggle-btn")) return;

    const id = e.target.dataset.id;
    const type = e.target.dataset.type;
    const container = document.querySelector(`.${type}-container[data-id="${id}"]`);

    const visible = container.classList.toggle("visible");
    e.target.textContent = (visible ? "Hide " : "Show ") + (type === "steps" ? "Steps" : "Ingredients");
  });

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

  // ------------------ Init ------------------
  const init = () => updateDisplay();

  return { init };
})();

RecipeApp.init();
