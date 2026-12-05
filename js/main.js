const recipeList = document.querySelector("#recipe-list");
let savedCount = 0;

function cardHTML(recipe) {
  return `
        <div class="col-12 md:col-6 lg:col-4">
        <div class="card h-100 recipe-card">
                <img src="${recipe.image}" class="card-img-top" alt="${recipe.title}">
                <div class="card-body recipe-card-body">
                <p>${recipe.category}</p>
                    <h3 class="card-title">${recipe.title}</h3>
                <p>${recipe.description}</p>
                <p>Difficulty: ${recipe.difficulty}</p>
                <p>Servings: ${recipe.servings}</p>
                <button type="button" class="btn-solid theme-primary save-btn" data-recipe-id="${recipe.id}" aria-pressed="false">
                Add to Save
                </button>
                </div>
            </div>
        </div>
    `;
}

if (recipeList) {
  recipeList.innerHTML = recipes.map(cardHTML).join("");
}

if (recipeList)
  recipeList.addEventListener("click", (event) => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;
    const isSaved = btn.classList.toggle("savedCount");
    btn.textContent = isSaved ? "Saved" : "Add to Saved";
    btn.setAttribute("aria-pressed", isSaved);
    savedCount = isSaved ? savedCount + 1 : savedCount - 1;

    document.querySelector("#savedCount").textContent =
      ` Saved Recipes = ${savedCount}`;
  });

const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "🌑" : "🌕";
  themeBtn.setAttribute("aria-pressed", goDark);
});

const readMoreBtn = document.querySelector("#readMoreBtn");
const tips = document.querySelector("#tips");

if (readMoreBtn) {
  readMoreBtn.addEventListener("click", () => {
    tips.hidden = !tips.hidden;
    readMoreBtn.textContent = tips.hidden ? "Read More" : "Show Less";
  });
}

const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

if (message && charCount) {
  message.addEventListener("input", () => {
    charCount.textContent = `Characters: ${message.value.length}`;
  });
}
