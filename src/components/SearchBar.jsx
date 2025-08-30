import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [ingredient, setIngredient] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (ingredient.trim()) {
      onSearch(ingredient.trim())
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto mb-8">
      <div className="flex shadow-2xl rounded-full overflow-hidden border-2 border-white/30">
        <input
          type="text"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          placeholder="Enter an ingredient (e.g., chicken, beef, tomato)"
          className="flex-1 px-6 py-4 text-lg border-0 focus:outline-none focus:ring-0 bg-white/95 backdrop-blur-sm"
        />
        <button
          type="submit"
          className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold text-lg hover:from-orange-600 hover:to-red-600 focus:outline-none focus:ring-4 focus:ring-orange-300 transition-all duration-300 rounded-r-full border-l-2 border-white/30"
        >
          🍳 Cook!
        </button>
      </div>
      <p className="text-sm text-white mt-2 drop-shadow-lg">Try ingredients like chicken, beef, tomato, or cheese</p>
    </form>
  )
}

export default SearchBar
