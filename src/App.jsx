import React, { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filter";
import MealCard from "./components/MealCard";
import MealModal from "./components/MealModal";
import { api } from "./lib/api";



export default function App() {
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null); // null means “no filter”
  const [selectedArea, setSelectedArea] = useState(null); // null means “no filter”
  const [quickOnly, setQuickOnly] = useState(false);

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [modalMeal, setModalMeal] = useState(null);

  // New: result summary + flag to know user performed a search
  const [summary, setSummary] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    let ok = true;
    Promise.all([api.listCategories(), api.listAreas()])
      .then(([c, a]) => {
        if (!ok) return;
        setCategories(c?.meals || []);
        setAreas(a?.meals || []);
      })
      .catch(() => {})
      .finally(() => {});
    return () => { ok = false; };
  }, []);

  const searchByIngredients = async (ingredients) => {
    setLoading(true);
    setErr(null);
    setSummary(null);
    setHasSearched(true);
    try {
      // Fetch per-ingredient so we can detect which ones returned null
      const results = await Promise.all(
        ingredients.map(async (ing) => {
          const r = await api.byIngredient(ing);
          return { ing, meals: r?.meals || null };
        })
      ); // meals: null means no matches

      const notFound = results.filter(r => !r.meals).map(r => r.ing);
      const map = new Map();
      results.forEach(r => (r.meals || []).forEach(m => map.set(m.idMeal, m)));
      let merged = Array.from(map.values());

      // Only apply category filter if selected
      if (selectedCategory) {
        const byCat = await api.byCategory(selectedCategory);
        const allowed = new Set((byCat?.meals || []).map(m => m.idMeal));
        merged = merged.filter(m => allowed.has(m.idMeal));
      }

      // Only apply area filter if selected
      if (selectedArea) {
        const byArea = await api.byArea(selectedArea);
        const allowed = new Set((byArea?.meals || []).map(m => m.idMeal));
        merged = merged.filter(m => allowed.has(m.idMeal));
      }

      // Optional quick heuristic (can be left as-is or removed)
      if (quickOnly) {
        merged = merged.filter(m =>
          /salad|sandwich|egg|toast|omelette|pancake|taco|wrap/i.test(m.strMeal)
        ).concat(merged.slice(0, 6));
      }

      setMeals(merged);
      setSummary({
        type: "ingredient",
        ingredients,
        notFound,
        count: merged.length,
      });
    } catch (e) {
      setErr(e.message);
      setMeals([]);
      setSummary(null);
    } finally {
      setLoading(false);
    }
  };

  const onCategory = (c) => setSelectedCategory(c || null); // empty => null
  const onArea = (a) => setSelectedArea(a || null); // empty => null

  const ResultBanner = () => {
    if (!summary) return null;
    if (summary.type === "ingredient") {
      const list = summary.ingredients.join(", ");
      const nf = summary.notFound;
      return (
        <div className="rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-800">
          {summary.count > 0
            ? <>Found {summary.count} meal(s) for {list}.{nf.length ? ` No matches for: ${nf.join(", ")}.` : ""}</>
            : <>No meals found for {list}.{nf.length ? ` No matches for: ${nf.join(", ")}.` : ""}</>}
        </div>
      );
    }
    return null;
  };

  const headerNote = useMemo(() =>
    quickOnly
      ? "Quick ideas is heuristic (no prep times in API)."
      : "Tip: Search by ingredients; Category/Area are optional."
  , [quickOnly]);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Taylor’s Recipe Ideas</h1>
        <p className="text-gray-600 mt-1">{headerNote}</p>
      </header>

      <div className="flex flex-col gap-4 mb-4">
        <SearchBar onSearch={searchByIngredients} />
        <Filters
          categories={categories}
          areas={areas}
          selectedCategory={selectedCategory}
          selectedArea={selectedArea}
          quickOnly={quickOnly}
          onCategory={onCategory}
          onArea={onArea}
          onQuickOnly={setQuickOnly}
          onRandom={() => {}}
        />
      </div>

      <ResultBanner />

      {loading && <div className="text-gray-700 mt-3">Loading…</div>}
      {err && <div className="text-red-600 mt-3">Error: {err}</div>}

      {hasSearched && !loading && !err && meals.length === 0 && (
        <div className="text-gray-600 mt-3">
          No meals found. Try different ingredients or clear filters.
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
        {meals.map(m => (
          <MealCard key={m.idMeal} meal={m} onOpen={setModalMeal} />
        ))}
      </div>

      {modalMeal && (
        <MealModal meal={modalMeal} onClose={() => setModalMeal(null)} />
      )}
    </div>
  );
}