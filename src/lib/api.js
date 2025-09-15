const BASE = import.meta.env.VITE_MEALDB_BASE_URL?.replace(/\/$/, "") || "https://www.themealdb.com/api/json/v1/1";

const json = async (path) => {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

export const api = {
  // Filter by main ingredient
  byIngredient: async (ingredient) => json(`/filter.php?i=${encodeURIComponent(ingredient)}`), // [1][4]

  // List metadata
  listCategories: async () => json(`/list.php?c=list`), // [1]
  listAreas: async () => json(`/list.php?a=list`), // [1]

  // Filter by category or area
  byCategory: async (category) => json(`/filter.php?c=${encodeURIComponent(category)}`), // [1]
  byArea: async (area) => json(`/filter.php?a=${encodeURIComponent(area)}`), // [1]

  // Random meal
  random: async () => json(`/random.php`), // [1]

  // Lookup full details by id
  lookup: async (idMeal) => json(`/lookup.php?i=${encodeURIComponent(idMeal)}`), // [1][6]
};
