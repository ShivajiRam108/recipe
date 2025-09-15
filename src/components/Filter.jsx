import React from "react";

export default function Filters({
  categories,
  areas,
  selectedCategory,
  selectedArea,
  quickOnly,
  onCategory,
  onArea,
  onQuickOnly,
  onRandom
}) {
  return (
    <div className="flex flex-col md:flex-row gap-3 md:items-center">
      <select
        value={selectedCategory || ""}
        onChange={(e) => onCategory(e.target.value || null)}
        className="px-3 py-2 rounded-lg border border-gray-300"
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.strCategory} value={c.strCategory}>
            {c.strCategory}
          </option>
        ))}
      </select>

      <select
        value={selectedArea || ""}
        onChange={(e) => onArea(e.target.value || null)}
        className="px-3 py-2 rounded-lg border border-gray-300"
      >
        <option value="">All Areas</option>
        {areas.map((a) => (
          <option key={a.strArea} value={a.strArea}>
            {a.strArea}
          </option>
        ))}
      </select>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={quickOnly}
          onChange={(e) => onQuickOnly(e.target.checked)}
        />
        <span className="text-sm md:text-base">
          Quick ideas (heuristic)
        </span>
      </label>

      <button
        onClick={onRandom}
        className="px-3 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
      >
        Surprise me
      </button>
    </div>
  );
}
