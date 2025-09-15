import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { extractIngredients } from "../utils/parseMeal";

export default function MealModal({ meal, onClose }) {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let ok = true;
    setLoading(true);
    setErr(null);

    api.lookup(meal.idMeal)
      .then((d) => {
        if (!ok) return;
        const m = d?.meals?. [0] || null;
        setDetail(m);
      })
      .catch((e) => ok && setErr(e.message))
      .finally(() => ok && setLoading(false));

    return () => {
      ok = false;
    };
  }, [meal.idMeal]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-semibold text-lg">
            {meal.strMeal}
          </h2>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300"
          >
            Close
          </button>
        </div>

        {loading && <div className="p-6">Loading…</div>}
        {err && <div className="p-6 text-red-600">Error: {err}</div>}

        {detail && (
          <div className="grid md:grid-cols-2 gap-4 p-4">
            <img
              src={detail.strMealThumb}
              alt={detail.strMeal}
              className="w-full h-64 object-cover rounded-lg"
            />

            <div className="space-y-3">
              <div className="text-sm text-gray-600">
                <span className="mr-2">Category: {detail.strCategory || "—"}</span>
                <span>Area: {detail.strArea || "—"}</span>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Ingredients</h3>
                <ul className="list-disc list-inside space-y-1">
                  {extractIngredients(detail).map((it, i) => (
                    <li key={i}>
                      {it.ingredient} {it.measure ? `— ${it.measure}` : ""}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Instructions</h3>
                <p className="whitespace-pre-line text-sm leading-6">
                  {detail.strInstructions || "No instructions provided."}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
