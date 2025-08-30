function RecipeCard({ recipe, onViewDetails }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-100">
      <div className="relative">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-56 object-cover"
        />
        <div className="absolute top-3 right-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
          🍽️ Recipe
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">{recipe.strMeal}</h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">ID: {recipe.idMeal}</span>
          <button
            onClick={() => onViewDetails(recipe.idMeal)}
            className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-lg hover:from-green-500 hover:to-blue-600 transition-all duration-300 text-sm font-medium"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}

export default RecipeCard
