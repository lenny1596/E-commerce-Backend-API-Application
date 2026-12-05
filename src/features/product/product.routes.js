//* manage all product routes
// 1. import express
import express from "express";
import ProductController from "./product.controller.js";
import fileUploadMiddleware from "../../middlewares/fileUpload.middleware.js";
import ProductRepository from "./product.repository.js";
import UserRepository from "../user/user.repository.js";
import {
  validateCreateProduct,
  validateFilterProduct,
  validateRateProduct,
} from "./product.validation.js";
import { handleValidationErrors } from "../../middlewares/validation.middleware.js";

// 2. initialize express router
const router = express.Router();

// 2.2 create instance of user repository and product repository
const productRepository = new ProductRepository();
const userRepository = new UserRepository();

// 3. create instance of product controller and pass product and user repo as dependency
const controller = new ProductController({ productRepository, userRepository });

// 3. define routes for (after) /api/products
router.get("/", (req, res) => controller.getAllProducts(req, res));

router.get(
  "/filter",
  validateFilterProduct,
  handleValidationErrors,
  (req, res) => controller.filterProducts(req, res),
);

router.get("/:id", (req, res) => controller.getProduct(req, res));

router.post(
  "/",
  fileUploadMiddleware.single("image"),
  validateCreateProduct,
  handleValidationErrors,
  (req, res) => controller.createProduct(req, res),
);

router.post("/rate", validateRateProduct, handleValidationErrors, (req, res) =>
  controller.rateProduct(req, res),
);

// 4. export router
export default router;
