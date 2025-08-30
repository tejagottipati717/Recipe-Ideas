import React from 'react'
import SearchBar from './components/SearchBar'
import RecipeList from './components/RecipeList'
import RecipeModal from './components/RecipeModal'
import './App.css'

function App() {
  const [recipes, setRecipes] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState(null)
  const [selectedRecipeId, setSelectedRecipeId] = React.useState(null)

  const fetchRecipes = async (ingredient) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`)
      const data = await response.json()
      if (data.meals) {
        setRecipes(data.meals)
      } else {
        setRecipes([])
        setError('No recipes found for this ingredient.')
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please try again.')
    }
    setLoading(false)
  }

  const handleViewDetails = (recipeId) => {
    setSelectedRecipeId(recipeId)
  }

  const handleCloseModal = () => {
    setSelectedRecipeId(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100">
      {/* Hero Section */}
      <div className="hero-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Recipe Ideas for Taylor
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto drop-shadow">
            Discover delicious meals based on your ingredients. Perfect for busy professionals like you!
          </p>
          <SearchBar onSearch={fetchRecipes} />
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12 min-h-[400px]">
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            <p className="ml-4 text-lg text-gray-600">Finding recipes...</p>
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center max-w-md mx-auto">
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}
        {recipes !== null && <RecipeList recipes={recipes} onViewDetails={handleViewDetails} />}
        {recipes === null && (
          <div className="mt-20 text-center text-gray-600 animate-fadeIn">
            <h2 className="text-3xl font-semibold mb-4">Welcome to Recipe Ideas!</h2>
            <p className="mb-6 max-w-xl mx-auto">
              Start by entering an ingredient above to discover delicious meal ideas tailored just for you.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 Recipe Ideas App. Powered by TheMealDB API.</p>
        </div>
      </footer>

      {/* Recipe Modal */}
      <RecipeModal recipeId={selectedRecipeId} onClose={handleCloseModal} />
    </div>
  )
}

export default App
