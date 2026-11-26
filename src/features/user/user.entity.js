import crypto from "node:crypto";

export default class UserEntity {
  constructor({ name, email, password }) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.email = email;
    this.password = password;
    this.createdAt = new Date();
  }
}
