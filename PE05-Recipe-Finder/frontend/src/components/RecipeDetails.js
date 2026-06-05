import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_URL = "https://silver-space-chainsaw-q6w4gp54gj7c6w4j-5050.app.github.dev/recipes";

export default function RecipeDetails() {
  const [recipe, setRecipe] = useState(null);
  const params = useParams();

  useEffect(() => {
    async function getRecipe() {
      const response = await fetch(`${API_URL}/${params.id}`);
      const data = await response.json();
      setRecipe(data);
    }

    getRecipe();
  }, [params.id]);

  if (!recipe) {
    return <div className="container mt-4">Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <h2>{recipe.name}</h2>

      <p><strong>Category:</strong> {recipe.category}</p>
      <p><strong>Ingredients:</strong></p>
      <p>{recipe.ingredients}</p>

      <p><strong>Cooking Instructions:</strong></p>
      <p>{recipe.instructions}</p>

      <Link className="btn btn-secondary" to="/">
        Back to Recipes
      </Link>
    </div>
  );
}