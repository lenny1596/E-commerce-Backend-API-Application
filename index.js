// global modules
import express from "express";

const app = express();

// requests
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

// listen
const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server is running on port:", PORT);
});
