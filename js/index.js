const meals = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80",
    tags: ["Easy", "Italian"],
    rating: 4.8,
    reviews: 234,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water"
    ]
  },
  {
    name: "Chicken Shawarma",
    description: "Juicy marinated chicken with garlic sauce wrapped in warm pita bread",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80",
    tags: ["Medium", "Arabic"],
    rating: 4.9,
    reviews: 312,
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    ingredients: [
      "600g chicken thighs, boneless",
      "2 tsp cumin",
      "2 tsp paprika",
      "1 tsp turmeric",
      "4 cloves garlic, minced",
      "3 tbsp olive oil",
      "Pita bread & garlic sauce"
    ]
  },
  {
    name: "Beef Kofta",
    description: "Spiced minced beef grilled on skewers served with tahini sauce",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80",
    tags: ["Medium", "Egyptian"],
    rating: 4.7,
    reviews: 198,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "3 people",
    ingredients: [
      "500g minced beef",
      "1 onion, grated",
      "2 tsp cumin",
      "1 tsp coriander",
      "1 tsp cinnamon",
      "Salt and pepper",
      "Fresh parsley, chopped"
    ]
  },
  {
    name: "Molokhia with Chicken",
    description: "Classic Egyptian green soup made with jute leaves served over rice",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
    tags: ["Easy", "Egyptian"],
    rating: 4.6,
    reviews: 145,
    prepTime: "10 min",
    cookTime: "40 min",
    servings: "5 people",
    ingredients: [
      "500g fresh or frozen molokhia",
      "1 whole chicken",
      "1 head garlic, minced",
      "2 tbsp coriander",
      "2 tbsp butter",
      "Chicken stock",
      "Rice for serving"
    ]
  },
  {
    name: "Margherita Pizza",
    description: "Classic pizza with tomato sauce, fresh mozzarella and basil leaves",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
    tags: ["Medium", "Italian"],
    rating: 4.5,
    reviews: 278,
    prepTime: "30 min",
    cookTime: "15 min",
    servings: "3 people",
    ingredients: [
      "300g pizza dough",
      "150g tomato sauce",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "1 tsp oregano",
      "Salt to taste"
    ]
  }
];



var currentIndex = 0;

function getRandomMeal() {
  var randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * meals.length);
  } while (randomIndex === currentIndex && meals.length > 1);

  currentIndex = randomIndex;
  return meals[currentIndex];
}




function renderMeal(meal) {
  // Image
  document.getElementById("recipe-img").src = meal.image;
  document.getElementById("recipe-img").alt = meal.name;

  // Rating
  document.getElementById("recipe-rating-value").textContent = meal.rating;
  document.getElementById("recipe-reviews").textContent = "(" + meal.reviews + " reviews)";

  // Stats
  document.getElementById("recipe-prep").textContent  = meal.prepTime;
  document.getElementById("recipe-cook").textContent  = meal.cookTime;
  document.getElementById("recipe-serve").textContent = meal.servings;

  // Tags
  const tagsEl = document.getElementById("recipe-tags");
  tagsEl.innerHTML = "";
  meal.tags.forEach(function(tag) {
    const span = document.createElement("span");
    span.className = "recipe-tag tag-" + tag.toLowerCase();
    span.textContent = tag;
    tagsEl.appendChild(span);
  });

  // Title & description
  document.getElementById("recipe-title").textContent = meal.name;
  document.getElementById("recipe-desc").textContent  = meal.description;

  // Ingredients list
  const list = document.getElementById("ingredients-list");
  list.innerHTML = "";
  meal.ingredients.forEach(function(item, i) {
    const div = document.createElement("div");
    div.className = "ingredient-item";
    div.innerHTML = '<div class="ingredient-num">' + (i + 1) + '</div>' + item;
    list.appendChild(div);
  });

  // Reset to Ingredients tab when meal changes
  switchTab(document.querySelector('.recipe-tab'), 'ingredients');
}




function tryAnotherRecipe() {
  const meal = getRandomMeal();
  renderMeal(meal);
}



function switchTab(btn, tabId) {
  document.querySelectorAll('.recipe-tab').forEach(function(t) {
    t.classList.remove('active');
  });
  document.querySelectorAll('.tab-content-panel').forEach(function(p) {
    p.style.display = 'none';
  });
  btn.classList.add('active');
  document.getElementById('tab-' + tabId).style.display = 'block';
}


// ============================================
//  On Page Load → show a random meal
// ============================================

window.onload = function() {
  const meal = getRandomMeal();
  renderMeal(meal);
};