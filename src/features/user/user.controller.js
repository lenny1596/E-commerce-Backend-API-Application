import UserModel from "../user/user.model.js";

export default class UserController {
  // register
  register(req, res) {
    const { name, email, password, role } = req.body;
    const user = UserModel.register(name, email, password, role);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  }

  // login
  login(req, res) {
    const { email, password } = req.body;
    const user = UserModel.login(email, password);

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  }
}
