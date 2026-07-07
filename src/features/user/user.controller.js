// global modules
import jwt from "jsonwebtoken";

// local modules
import UserModel from "../user/user.model.js";

export default class UserController {
  // register
  async register(req, res) {
    const { name, email, password, role } = req.body;
    const user = await UserModel.register(name, email, password, role);

    if (user) {
      return res.status(201).json({
        success: true,
        message: "Registered successfully",
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Registration failed. Please try again.",
      });
    }
  }

  // login
  async login(req, res) {
    const { email, password } = req.body;
    const user = await UserModel.login(email, password);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Login failed. Please check your credentials.",
      });
    } else {
      // create token
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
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
}
