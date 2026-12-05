const recipeList = document.querySelector("#recipe-list");

function cardHTML(recipe) {
  return `
        <div class="col-12 md:col-6 lg:col-4">
        <div class="card h-100">
                <img src="${recipe.image}" class="card-img-top" alt="${recipe.title}">
                <div class="card-body">
                <p>${recipe.category}</p>
                    <h3 class="card-title">${recipe.title}</h3>
                <p>${recipe.description}</p>
                <p>Difficulty: ${recipe.difficulity}</p>
                <p>Servings: ${recipe.servings}</p>
                <button type="button" class="btn-solid theme-primary save-btn" data-recipe-id="${recipe.id}" aria-pressed="false">
                Add to Save
                </button>
                </div>
            </div>
        </div>
    `;
}

recipeList.innerHTML = recipes.map(cardHTML).join("");

recipeList.addEventListener("click", (event) => {
  const btn = event.target.closest(".save-btn");
  if (!btn) return;
  const isSaved = btn.classList.toggle("is-saved");
  btn.textContent = isSaved ? "Saved" : "Add to Save";
  btn.setAttribute("aria-pressed", isSaved);
});
