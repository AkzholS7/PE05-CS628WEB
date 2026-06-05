import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "https://silver-space-chainsaw-q6w4gp54gj7c6w4j-5050.app.github.dev/recipes";

export default function RecipeList() {
  const [recipes, setRecipes] = useState([]);

  async function getRecipes() {
    const response = await fetch(API_URL);
    const data = await response.json();
    setRecipes(data);
  }

  async function deleteRecipe(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    setRecipes(recipes.filter((recipe) => recipe._id !== id));
  }

  useEffect(() => {
    getRecipes();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Recipe List</h2>

      {recipes.length === 0 ? (
        <p>No recipes available. Add a new recipe to get started.</p>
      ) : (
        <div className="row">
          {recipes.map((recipe) => (
            <div className="col-md-4 mb-3" key={recipe._id}>
              <div className="card h-100">
                <div className="card-body">
                  <h5>
                    <Link to={`/recipes/${recipe._id}`}>{recipe.name}</Link>
                  </h5>
                  <p><strong>Category:</strong> {recipe.category}</p>

                  <Link className="btn btn-primary btn-sm me-2" to={`/edit/${recipe._id}`}>
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteRecipe(recipe._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}