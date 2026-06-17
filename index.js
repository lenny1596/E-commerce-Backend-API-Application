// global modules
import express from "express";

// local modules
import productRouter from "./src/features/product/product.routes.js";

const app = express();

// redirect to router
app.use("/api/products", productRouter);

// test route
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

// listen
const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server is running on port:", PORT);
});
