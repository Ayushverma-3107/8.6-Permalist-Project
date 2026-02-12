import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// Setup EJS
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Database connection
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "permalist",   
  password: "Ayush123",    
  port: 5432,
});
db.connect().catch((err) => console.error("DB Connection Error:", err));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Home Route
app.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM items ORDER BY id ASC");
    const items = result.rows;

    res.render("index.ejs", {
      listTitle: "Today",
      listItems: items,
    });
  } catch (err) {
    console.error("Error fetching items:", err);
    res.send("Database error. Check console.");
  }
});

// Add Item
app.post("/add", async (req, res) => {
  const item = req.body.newItem;

  try {
    if (item.trim() !== "") {
      await db.query("INSERT INTO items (title) VALUES ($1)", [item]);
    }
    res.redirect("/");
  } catch (err) {
    console.error("Error adding item:", err);
    res.send("Error adding item.");
  }
});

// Edit Item
app.post("/edit", async (req, res) => {
  const { updatedItemTitle, updatedItemId } = req.body;

  try {
    await db.query("UPDATE items SET title = $1 WHERE id = $2", [
      updatedItemTitle,
      updatedItemId,
    ]);
    res.redirect("/");
  } catch (err) {
    console.error("Error editing item:", err);
    res.send("Error editing item.");
  }
});

// Delete Item
app.post("/delete", async (req, res) => {
  const { deleteItemId } = req.body;

  try {
    await db.query("DELETE FROM items WHERE id = $1", [deleteItemId]);
    res.redirect("/");
  } catch (err) {
    console.error("Error deleting item:", err);
    res.send("Error deleting item.");
  }
});

// Start Server
app.listen(port, () => {
  console.log(`✅ Server is running at http://localhost:${port}`);
});
