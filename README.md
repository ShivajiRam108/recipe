# Taylor’s Recipe Ideas

A fast React + Vite + Tailwind app for discovering recipes by ingredients, mood (category/area), and a “quick ideas” heuristic using TheMealDB.

## Run locally
- npm install
- npm run dev

## Environment
- Create .env with:
  VITE_MEALDB_BASE_URL=https://www.themealdb.com/api/json/v1/1

## Features
- Filter by ingredient(s) using TheMealDB filter endpoint (OR merge across ingredients).
- Explore by Category and Area via list endpoints and filter endpoints.
- “Surprise me” random meal.
- Open a meal to see full instructions and ingredients via lookup-by-id.

## Notes
- The public test key is “1” as part of the base path.
- The free API supports a single-ingredient filter per call; multi-ingredient AND requires premium support or client-side combining with extra requests.
- Prep/cook time is not included in the meal schema, so quickness is heuristic only.
