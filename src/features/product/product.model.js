import crypto from "node:crypto";
import UserModel from "../user/user.model.js";
import { ApplicationError } from "../../errors/application.error.js";

export default class ProductModel {
  constructor(name, description, imageUrl, category, sizes, price) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.description = description;
    this.imageUrl = imageUrl;
    this.category = category;
    this.sizes = sizes;
    this.price = price;
  }

  // methods
  static getAll() {
    return products;
  }

  static get(id) {
    return products.find((product) => product.id === id);
  }

  static add(product) {
    const { name, description, imageUrl, category, sizes, price } = product;
    const newProduct = new ProductModel(
      name,
      description,
      imageUrl,
      category,
      sizes,
      price,
    );

    products.push(newProduct);
    return newProduct;
  }

  static filter(minPrice, maxPrice) {
    return products.filter((product) => {
      return (
        (!minPrice || product.price >= minPrice) &&
        (!maxPrice || product.price <= maxPrice)
      );
    });
  }

  static rate(userId, productId, rating) {
    // check if userId and productId are valid
    const user = UserModel.getUser(userId);
    if (!user) throw new ApplicationError("User not found", 404);

    const product = this.get(productId);
    if (!product) throw new ApplicationError("Product not found", 404);

    // check if there is rating, else add new rating array and push rating
    if (!product.ratings) {
      product.ratings = [];
      product.ratings.push({ userId: userId, rating: rating });
    } else {
      // check if rating already exists, update rating
      const existingRating = product.ratings.find((r) => r.userId === userId);
      if (existingRating) {
        existingRating.rating = rating;
      } else {
        product.ratings.push({ userId: userId, rating: rating });
      }
    }
  }
}

// initial data
const products = [
  new ProductModel(
    "Product 1",
    "Description for Product 1",
    "https://img.damensch.com/products/johnny_polo_wisdom_wine_(5).jpg?fm=webp",
    "Category 1",
    ["S", "M", "L"],
    19.99,
  ),
  new ProductModel(
    "Product 2",
    "Description for Product 2",
    "https://media-us.landmarkshops.in/cdn-cgi/image/h=831,w=615,q=85,fit=cover/max-new/1000013611958-Beige-BEIGE-1000013611958_01-2100.jpg",
    "Category 2",
    ["M", "L", "XL"],
    24.99,
  ),
  new ProductModel(
    "Product 3",
    "Description for Product 3",
    "https://campussutra.com/cdn/shop/files/CSMSSTS6373_1_9a09e7eb-9614-4ea7-ac27-2278303c30fb.jpg?v=1724336779",
    "Category 3",
    ["S", "M"],
    14.99,
  ),
  new ProductModel(
    "Product 4",
    "Description for Product 4",
    "https://www.rockit.co.in/cdn/shop/files/2240102013-1-38_6.jpg?v=1725625576",
    "Category 4",
    ["L", "XL"],
    29.99,
  ),
  // Add more products here
];
