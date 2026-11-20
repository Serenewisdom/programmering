//mock-data
let recipes = [
  {
    id: 1,
    name: "Krämig pasta",
    category: "Vegetariskt",
    price: 45,
    icon: "🍝",
    ingredients: ["Pasta", "Vitlök"],
  },
  {
    id: 2,
    name: "Tacos",
    category: "Kött",
    price: 60,
    icon: "🌮",
    ingredients: ["Färs", "Tortilla"],
  },
  {
    id: 3,
    name: "Lax med potatis",
    category: "Fisk",
    price: 85,
    icon: "🐟",
    ingredients: ["Lax", "Potatis"],
  },
  {
    id: 4,
    name: "Linssoppa",
    category: "Vegetariskt",
    price: 30,
    icon: "🥣",
    ingredients: ["Röda linser", "Lök"],
  },
];

let currentPortions = 2;

const recipeContainer = document.getElementById("recipe-container");
const filterCategory = document.getElementById("filter-category");
const recipeCount = document.getElementById("recipe-count");
const portionCountSpan = document.getElementById("portion-count");
const btnPlus = document.getElementById("btn-plus");
const btnMinus = document.getElementById("btn-minus");
const addRecipeForm = document.getElementById("add-recipe-form");

//Flytta filtreringsfunktion hit när den är klar
const updateList = () => {
  let result = [...recipes];

  result = result.filter(
    (recipe) =>
      filterCategory.value === recipe.category ||
      filterCategory.value === "Alla",
  );

  render(result);
};

//Uppflyttad, separat, funktion
const addRecipe = () => {
  const name = document.getElementById("input-name").value;
  const category = document.getElementById("input-category").value;
  const price = document.getElementById("input-price").value;
  const icon = document.getElementById("input-icon").value;
  const ingredientsInput = document.getElementById("input-ingredients").value;

  const ingredients = ingredientsInput.split(",");

  const newRecipe = {
    id: Date.now(),
    name: name,
    category: category,
    price: price,
    icon: icon,
    ingredients: ingredients,
  };

  recipes.push(newRecipe);
  addRecipeForm.reset();
};

//Det som ska ritas ut
const render = (result) => {
  recipeCount.textContent = `${result.length} st`;
  recipeContainer.innerHTML = "";

  result.forEach((recipe) => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    const totalPrice = recipe.price * currentPortions;

    card.innerHTML = `<div>
                        <div class="recipe-header">
                            <span class="recipe-icon">${recipe.icon}</span>
                            <span class="recipe-category-tag">${recipe.category}</span>
                        </div>
                        <div class="recipe-name">${recipe.name}</div>
                        <div class="recipe-ingredients">Ingredienser: ${recipe.ingredients.join(", ")}</div>
                    </div>
                    <div class="recipe-footer">
                        <div>
                            <span class="recipe-price-label">Totalt (${currentPortions} port)</span>
                            <span class="recipe-price-val">${totalPrice} kr</span>
                        </div>
                    </div>
                    `;

    recipeContainer.appendChild(card);
  });
};

filterCategory.addEventListener("change", updateList);

/* Kopiera och flytta upp när den är klar () => {
    let result = [...recipes]

    result = result.filter(recipe => {
        if (filterCategory.value === recipe.category) || filterCategory.value === 'Alla' {
            return true
        }
    })
}) */

btnPlus.addEventListener("click", () => {
  currentPortions++;
  portionCountSpan.textContent = currentPortions;
  updateList();
});

btnMinus.addEventListener("click", () => {
  if (currentPortions > 1) {
    currentPortions--;
    portionCountSpan.textContent = currentPortions;
    updateList();
  }
});

//TODO Se till att submit finns på rätt knapp
addRecipeForm.addEventListener("submit", (e) => {
  e.preventDefault();

  addRecipe();
  updateList();
});

/*Kopiera till en separat funktion
        const name = document.getElementById('input-name').value
        const category = document.getElementById('input-category').value
        const price = document.getElementById('input-price').value
        const icon = document.getElementById('input-icon').value
        const ingredientsInput = document.getElementById('input-ingredients').value

        const ingredients = ingredientsInput.split(',')

const newRecipe = {
    id: Date.now(),
    name: name,
    category: category,
    price: price,
    icon: icon,
    ingredients: ingredients
}

recipes.push(newRecipe)
addRecipeForm.reset();

updateList(); 
*/

updateList();
