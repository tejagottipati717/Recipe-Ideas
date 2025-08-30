import RecipeCard from './RecipeCard'

function RecipeList({ recipes, onViewDetails }) {
  if (recipes.length === 0) {
    return <p className="text-center text-gray-500">No recipes found. Try a different ingredient.</p>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.idMeal} recipe={recipe} onViewDetails={onViewDetails} />
      ))}
    </div>
  )
}

export default RecipeList
