import express from "express";
import CartController from "./cart.controller.js";

const controller = new CartController();

const router = express.Router();

// routes
router.get("/", controller.getCart);
router.post("/add", controller.addToCart);
router.delete("/delete/:id", controller.deleteItem);

export default router;
