import express from "express";
import UserController from "./user.controller.js";
import UserRepository from "./user.repository.js";
import { validateRegister, validateLogin } from "../user/user.validation.js";
import { handleValidationErrors } from "../../middlewares/validation.middleware.js";

// initialize express router
const router = express.Router();

// create repository instance
const userRepository = new UserRepository();

// create instance of user controller and inject user repo as dependency
const controller = new UserController({ userRepository });

// define routes
router.post("/register", validateRegister, handleValidationErrors, (req, res) =>
  controller.register(req, res),
);

router.post("/login", validateLogin, handleValidationErrors, (req, res) =>
  controller.login(req, res),
);

// export router
export default router;
