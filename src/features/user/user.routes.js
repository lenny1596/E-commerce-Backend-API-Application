import express from "express";
import UserController from "./user.controller.js";
import { validateRegister, validateLogin } from "../user/user.validation.js";
import { handleValidationErrors } from "../../middlewares/validation.middleware.js";

// initialize express router
const router = express.Router();

// create instance of user controller
const controller = new UserController();

// define routes
router.post(
  "/register",
  validateRegister,
  handleValidationErrors,
  controller.register,
);

router.post("/login", validateLogin, handleValidationErrors, controller.login);

// export router
export default router;
