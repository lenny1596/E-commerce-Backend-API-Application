import crypto from "node:crypto";

export default class UserModel {
  constructor(name, email, password, role) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
  }

  // methods
  static register(name, email, password, role) {
    const newUser = new UserModel(name, email, password, role);
    users.push(newUser);
    return newUser;
  }

  static login(email, password) {
    return users.find(
      (user) => user.email === email && user.password === password,
    );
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
