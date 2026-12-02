import { getDB } from "../../config/mongodb.js";

export default class ProductRepository {
  constructor() {}

  get collection() {
    return getDB().collection("products");
  }
  async findAll() {
    return await this.collection.find({}).toArray();
  }

  async findById(id) {
    return await this.collection.findOne({ id });
  }

  async create(productData) {
    return await this.collection.insertOne(productData);
  }

  async filter(minPrice, maxPrice) {
    const query = {};
    if (minPrice) query.price = { ...query.price, $gte: Number(minPrice) };
    if (maxPrice) query.price = { ...query.price, $lte: Number(maxPrice) };
    return await this.collection.find(query).toArray();
  }

  async addRating(productId, ratingDoc) {
    return await this.collection.findOneAndUpdate(
      { id: productId },
      { $push: { ratings: ratingDoc } },
      { returnDocument: "after" },
    );
  }

  async updateRating(productId, userId, rating) {
    return await this.collection.findOneAndUpdate(
      {
        id: productId,
        "ratings.userId": userId,
      },
      { $set: { "ratings.$.rating": rating } },
      { returnDocument: "after" },
    );
  }
}
