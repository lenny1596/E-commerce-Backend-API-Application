import { body, query } from "express-validator";

const validateCreateProduct = [
  body("name").trim().notEmpty().withMessage("Product name is required"),
  body("description")
    .trim()
    .notEmpty()
    .withMessage("Product description is required"),
  body("category")
    .trim()
    .notEmpty()
    .withMessage("Product category is required"),
  body("sizes").notEmpty().withMessage("Product sizes are required"),
  body("price")
    .notEmpty()
    .withMessage("Product price is required")
    .isNumeric()
    .withMessage("Product price must be a number")
    .custom((value) => parseFloat(value) > 0)
    .withMessage("Product price must be greater than 0"),
];

const validateRateProduct = [
  body("productId").notEmpty().withMessage("Product ID is required"),
  body("rating")
    .notEmpty()
    .withMessage("Product rating is required")
    .isNumeric()
    .withMessage("Product rating must be a number")
    .isFloat({ min: 1, max: 5 })
    .withMessage("Product rating must be between 1 and 5"),
];

const validateFilterProduct = [
  query("minPrice")
    .optional()
    .isNumeric()
    .withMessage("minPrice query must be a number"),
  query("maxPrice")
    .optional()
    .isNumeric()
    .withMessage("maxPrice query must be a number"),
];

export { validateCreateProduct, validateRateProduct, validateFilterProduct };
