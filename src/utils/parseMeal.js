export function extractIngredients(meal) {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const mea = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      items.push({
        ingredient: ing.trim(),
        measure: (mea || "").trim(),
      });
    }
  }
  return items;
}
