//* manage all product routes
// 1. import express
import express from "express";
import ProductController from "./product.controller.js";
import fileUploadMiddleware from "../../middlewares/fileUpload.middleware.js";

// 2. initialize express router
const router = express.Router();

// 3. instance of product controller
const controller = new ProductController();

// 3. define routes for (after) /api/products
router.get("/", controller.getAllProducts);
router.get("/filter", controller.filterProducts);

router.get("/:id", controller.getProduct);

router.post(
  "/",
  fileUploadMiddleware.single("image"),
  controller.createProduct,
);

router.post("/rate", controller.rateProduct);

// 4. export router
export default router;
