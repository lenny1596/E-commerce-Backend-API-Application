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

  async addOrUpdateRating(productId, userId, rating) {
    await this.collection.updateOne(
      { id: productId },
      { $pull: { ratings: { userId } } },
    );

    return await this.collection.findOneAndUpdate(
      { id: productId },
      { $push: { ratings: { userId, rating } } },
      { returnDocument: "after" },
    );
  }
}
