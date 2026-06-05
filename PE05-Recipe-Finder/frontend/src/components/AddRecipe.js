import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://silver-space-chainsaw-q6w4gp54gj7c6w4j-5050.app.github.dev/recipes";

export default function AddRecipe() {
  const [form, setForm] = useState({
    name: "",
    ingredients: "",
    instructions: "",
    category: "",
  });

  const navigate = useNavigate();

  function updateForm(value) {
    setForm((prev) => ({ ...prev, ...value }));
  }

  async function onSubmit(e) {
    e.preventDefault();

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setForm({
      name: "",
      ingredients: "",
      instructions: "",
      category: "",
    });

    navigate("/");
  }

  return (
    <div className="container mt-4">
      <h2>Add Recipe</h2>

      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Recipe Name</label>
          <input
            className="form-control"
            value={form.name}
            onChange={(e) => updateForm({ name: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Ingredients</label>
          <textarea
            className="form-control"
            value={form.ingredients}
            onChange={(e) => updateForm({ ingredients: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Cooking Instructions</label>
          <textarea
            className="form-control"
            value={form.instructions}
            onChange={(e) => updateForm({ instructions: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>
          <input
            className="form-control"
            value={form.category}
            onChange={(e) => updateForm({ category: e.target.value })}
            required
          />
        </div>

        <button className="btn btn-success" type="submit">
          Add Recipe
        </button>
      </form>
    </div>
  );
}