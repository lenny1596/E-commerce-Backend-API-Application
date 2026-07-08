import crypto from "node:crypto";
import bcrypt from "bcrypt";

export default class UserModel {
  constructor(name, email, password, role = null) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
  }

  // methods
  static async register(name, email, password, role = null) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = users.find((user) => user.email === email);
    if (existingUser) return null;

    const newUser = new UserModel(name, email, hashedPassword, role);
    users.push(newUser);
    return newUser;
  }

  static async login(email, password) {
    const user = users.find((user) => user.email === email);
    if (!user) return null;

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) return null;

    return user;
  }

  static getAllUsers() {
    return users;
  }

  static getUser(id) {
    return users.find((user) => user.id === id);
  }
}

// in-memory database
const users = [];
