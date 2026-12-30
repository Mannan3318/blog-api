const express = require("express");
const cors = require("cors");
require("dotenv").config();

const postRoutes = require("./routes/postRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to TechVerse Blog REST API",
    status: "Running"
  });
});

app.use("/api/posts", postRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "Endpoint not found"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});