// global modules
import jwt from "jsonwebtoken";

// local modules
import UserModel from "../user/user.model.js";

export default class UserController {
  // register
  register(req, res) {
    const { name, email, password, role } = req.body;
    const user = UserModel.register(name, email, password, role);

    return res.status(201).json({
      success: true,
      message: "Registration successful",
    });
  }

  // login
  login(req, res) {
    const { email, password } = req.body;
    const user = UserModel.login(email, password);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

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
      })
      .status(200)
      .json({
        success: true,
        message: "Login successful",
      });
  }
}
