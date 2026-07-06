// global modules
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import swagger from "swagger-ui-express";

// load environment variables
dotenv.config();

// local modules
import productRouter from "./src/features/product/product.routes.js";
import userRouter from "./src/features/user/user.routes.js";
import cartRouter from "./src/features/cart/cart.routes.js";
import { jwtAuth } from "./src/middlewares/jwtAuth.middleware.js";
// import { basicAuth } from "./src/middlewares/basicAuth.middleware.js";
import apiDocs from "./swagger.json" with { type: "json" };

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// redirect to routers
app.use("/api/users", userRouter);
app.use("/api/products", jwtAuth, productRouter);
app.use("/api/cart", jwtAuth, cartRouter);

// test route
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

// swagger docs
app.use("/api-docs", swagger.serve, swagger.setup(apiDocs));

// listen
const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server is running on port:", PORT);
});
