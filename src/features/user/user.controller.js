// global modules
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// local modules
import UserEntity from "./user.entity.js";
import UserRepository from "./user.repository.js";
import { ApplicationError } from "../../errors/application.error.js";
import UserEntity from "./user.entity.js";

export default class UserController {
  constructor() {
    this.userRepository = new UserRepository();
  }

  // register
  async register(req, res) {
    const { name, email, password } = req.body;

    // check if user exists already
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new ApplicationError("User already exists with this email", 400);
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // shape the data using entity
    const user = new UserEntity({ name, email, password: hashedPassword });

    // create user entry
    const result = await this.userRepository.create(user);

    if (!result.acknowledged) {
      throw new ApplicationError("Registration failed. Please Try Again.");
    }

    return res.status(201).json({
      success: true,
      message: "Registered successfully",
    });
  }

  // login
  async login(req, res) {
    const { email, password } = req.body;

    // check if email exists
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new ApplicationError("Email does not exists", 401);
    }

    // check if password is valid
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new ApplicationError("Invalid email or password", 401);
    }

    // create token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
        algorithm: "HS256",
      },
    );

    return res
      .cookie("token", token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      })
      .status(200)
      .json({
        success: true,
        message: "Logged in successfully",
      });
  }
}
