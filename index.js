// global modules
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import swagger from "swagger-ui-express";
import { join } from "node:path";

// local modules
import { connectToDB } from "./src/config/mongodb.js";
import userRouter from "./src/features/user/user.routes.js";
import productRouter from "./src/features/product/product.routes.js";
import cartRouter from "./src/features/cart/cart.routes.js";
import { jwtAuth } from "./src/middlewares/jwtAuth.middleware.js";
import apiDocs from "./swagger.json" with { type: "json" };
import winstonLogger from "./src/middlewares/winstonLogger.middleware.js";
import errorHandler from "./src/middlewares/errorhandler.middleware.js";

// import { basicAuth } from "./src/middlewares/basicAuth.middleware.js";
// import { logger } from "./src/middlewares/logger.middleware.js";

// create express app
const app = express();

// cors policy config using header
// app.use((req, res, next) => {
//   res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
//   res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
//   res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
//   if (req.method === "OPTIONS") return res.sendStatus(200);
//   next();
// });

// cors policy using 3rd party package
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(winstonLogger);
app.use("/uploads", express.static(join(process.cwd(), "uploads")));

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

// middleware for invalid routes
app.use((req, res) => {
  res
    .status(404)
    .end(
      `Cannot find ${req.url}. Please check our API docs at localhost:5000/api-docs`,
    );
});

// app-level error handler
app.use(errorHandler);

// port number
const PORT = process.env.PORT || 5000;

// start DB connection
await connectToDB();

// start app connection
app.listen(PORT, () => {
  console.log("Server is running on port:", PORT);
});
