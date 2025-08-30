# Recipe Ideas for Taylor

A modern, responsive web application built with React and Vite that helps busy professionals like Taylor discover delicious recipes based on available ingredients.

## Features

- 🔍 **Ingredient-based Search**: Find recipes using any ingredient you have
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- ⚡ **Fast & Modern**: Built with Vite for lightning-fast development and builds
- 🎨 **Beautiful UI**: Clean, attractive design with Tailwind CSS
- 🛡️ **Error Handling**: Graceful handling of network errors and no-results scenarios
- 🍳 **User-Friendly**: Intuitive interface perfect for busy professionals

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **API**: TheMealDB (https://www.themealdb.com/api)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd recipe-ideas
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

## Usage

1. Enter an ingredient in the search bar (e.g., "chicken", "beef", "tomato")
2. Click the "🍳 Cook!" button
3. Browse through the delicious recipe suggestions
4. Click "View Details" on any recipe card for more information

## API Integration

This app uses TheMealDB API for recipe data:
- Filter endpoint: `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`

## Project Structure

```
src/
├── components/
│   ├── SearchBar.jsx      # Ingredient search component
│   ├── RecipeList.jsx     # Recipe grid container
│   └── RecipeCard.jsx     # Individual recipe card
├── App.jsx                # Main application component
├── App.css                # Custom styles
├── index.css              # Tailwind CSS imports
└── main.jsx               # Application entry point
```

## Deployment

### CodeSandbox

1. Upload the project files to CodeSandbox
2. The app will run automatically

### Other Platforms

The built files in `dist/` can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [TheMealDB](https://www.themealdb.com/) for the recipe API
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React](https://reactjs.org/) for the UI framework
- [Vite](https://vitejs.dev/) for the build tool
