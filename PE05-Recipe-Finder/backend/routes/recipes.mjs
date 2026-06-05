import express from "express";
import { ObjectId } from "mongodb";
import { getDb } from "../db/conn.mjs";

const router = express.Router();

router.get("/", async (req, res) => {
  const db = getDb();
  const recipes = await db.collection("recipes").find({}).toArray();
  res.json(recipes);
});

router.get("/:id", async (req, res) => {
  const db = getDb();
  const recipe = await db.collection("recipes").findOne({
    _id: new ObjectId(req.params.id),
  });
  res.json(recipe);
});

router.post("/", async (req, res) => {
  const db = getDb();

  const newRecipe = {
    name: req.body.name,
    ingredients: req.body.ingredients,
    instructions: req.body.instructions,
    category: req.body.category,
  };

  const result = await db.collection("recipes").insertOne(newRecipe);
  res.status(201).json(result);
});

router.patch("/:id", async (req, res) => {
  const db = getDb();

  const updates = {
    $set: {
      name: req.body.name,
      ingredients: req.body.ingredients,
      instructions: req.body.instructions,
      category: req.body.category,
    },
  };

  const result = await db.collection("recipes").updateOne(
    { _id: new ObjectId(req.params.id) },
    updates
  );

  res.json(result);
});

router.delete("/:id", async (req, res) => {
  const db = getDb();

  const result = await db.collection("recipes").deleteOne({
    _id: new ObjectId(req.params.id),
  });

  res.json(result);
});

export default router;