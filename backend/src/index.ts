import express from "express";
import bodyParser from "body-parser";
import { loadAddons } from "./addons/addon.loader";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors()); // Enable CORS
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Load all addons dynamically
loadAddons(app);

// Root route
app.get("/", (req, res) => {
  res.send("🚀 PetrolMS Backend is running");
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
