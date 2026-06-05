import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import recipes from "./routes/recipes.mjs";
import { connectToServer } from "./db/conn.mjs";

dotenv.config({ path: "./config.env" });

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/recipes", recipes);

app.get("/", (req, res) => {
  res.send("Recipe Finder Backend is running");
});

connectToServer().then(() => {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
});