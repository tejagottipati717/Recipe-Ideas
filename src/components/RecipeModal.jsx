import { useState, useEffect } from 'react'

function RecipeModal({ recipeId, onClose }) {
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (recipeId) {
      fetchRecipeDetails()
    }
  }, [recipeId])

  const fetchRecipeDetails = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`)
      const data = await response.json()
      if (data.meals && data.meals[0]) {
        setRecipe(data.meals[0])
      } else {
        setError('Recipe details not found.')
      }
    } catch (err) {
      setError('Failed to fetch recipe details.')
    }
    setLoading(false)
  }

  const getIngredients = () => {
    if (!recipe) return []
    const ingredients = []
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`]
      const measure = recipe[`strMeasure${i}`]
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure} ${ingredient}`)
      }
    }
    return ingredients
  }

  const getInstructions = () => {
    if (!recipe || !recipe.strInstructions) return []
    const instructions = recipe.strInstructions
    // Try to split by numbers or periods
    const steps = instructions.split(/\d+\./).filter(step => step.trim())
    if (steps.length > 1) {
      return steps.map(step => step.trim())
    } else {
      // If no numbered steps, split by sentences
      return instructions.split(/[.!?]+/).filter(step => step.trim())
    }
  }

  if (!recipeId) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-800">{recipe?.strMeal}</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          {loading && (
            <div className="flex justify-center items-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
              <p className="ml-2">Loading recipe details...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {recipe && !loading && (
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    className="w-full md:w-1/2 rounded-lg object-cover"
                  />
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-xl font-semibold mb-2">{recipe.strTags ? recipe.strTags.split(',').join(', ') : 'Delicious Recipe'}</h3>
                    <p className="text-gray-700 mb-4">{recipe.strArea} - {recipe.strCategory}</p>
                    <p className="text-gray-600">{recipe.strInstructions ? recipe.strInstructions.substring(0, 150) + '...' : ''}</p>
                  </div>
                </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Ingredients</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {getIngredients().map((ingredient, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">How to Cook</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <ol className="list-decimal list-inside text-gray-700 space-y-2">
                    {getInstructions().map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>

              {recipe.strYoutube && (
                <div>
                  <h3 className="text-xl font-semibold mb-3">Video Tutorial</h3>
                  <a
                    href={recipe.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Watch on YouTube
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RecipeModal
