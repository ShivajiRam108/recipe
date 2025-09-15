import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const list = value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    onSearch(list);
  };

  return (
    <form onSubmit={submit} className="flex gap-2 w-full">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type ingredients: e.g. chicken, garlic"
        className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
      />
      <button
        type="submit"
        className="px-4 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700"
      >
        Find Meals
      </button>
    </form>
  );
}
