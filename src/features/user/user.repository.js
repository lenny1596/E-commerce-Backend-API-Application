import { getDB } from "../../config/mongodb.js";

export default class UserRepository {
  constructor() {}

  get collection() {
    return getDB().collection("users");
  }

  async findByEmail(email) {
    return await this.collection.findOne({ email });
  }

  async findById(id) {
    return await this.collection.findOne({ id });
  }

  async create(userData) {
    return await this.collection.insertOne(userData);
  }
}
