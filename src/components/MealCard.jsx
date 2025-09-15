import React from "react";

export default function MealCard({ meal, onOpen }) {
  return (
    <button
      onClick={() => onOpen(meal)}
      className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition p-3 text-left"
    >
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-44 object-cover rounded-lg"
      />
      <div className="mt-3">
        <h3 className="font-semibold line-clamp-2">{meal.strMeal}</h3>
      </div>
    </button>
  );
}
