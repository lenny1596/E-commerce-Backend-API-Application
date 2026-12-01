import crypto from "node:crypto";

export default class UserModel {
  constructor({ name, email, password }) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.email = email;
    this.password = password;
    this.createdAt = new Date();
  }
}
