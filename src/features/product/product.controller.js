import ProductModel from "./product.model.js";
import { ApplicationError } from "../../errors/application.error.js";

export default class ProductController {
  constructor({ productRepository, userRepository } = {}) {
    this.productRepository = productRepository;
    this.userRepository = userRepository;
  }

  async getProduct(req, res) {
    const { id } = req.params;
    const product = await this.productRepository.findById(id);
    if (product) {
      return res.status(200).json(product);
    } else {
      return res.status(404).json({ error: "Product not found" });
    }
  }

  async getAllProducts(req, res) {
    const products = await this.productRepository.findAll();
    if (products.length > 0) {
      return res.status(200).json(products);
    } else {
      return res.status(404).json({ error: "Products not found" });
    }
  }

  async createProduct(req, res) {
    // check if image file exists or not
    if (!req.file) {
      return res.status(400).json({ error: "No image file uploaded" });
    }

    const product = {
      name: req.body.name,
      description: req.body.description,
      imageUrl: req.file.filename,
      category: req.body.category,
      sizes: req.body.sizes.split(","),
      price: parseFloat(req.body.price),
    };

    const newProductInstance = new ProductModel(product);

    const result = await this.productRepository.create(newProductInstance);

    if (result.acknowledged && result.insertedId) {
      return res.status(201).json(newProductInstance);
    } else {
      return res
        .status(500)
        .json({ error: "Internal server error. Please try again." });
    }
  }

  async rateProduct(req, res) {
    const userId = req.user.id;
    const { rating, productId } = req.body;

    // check if user exists in db
    const user = await this.userRepository.findById(userId);
    if (!user) throw new ApplicationError("User not found", 404);

    // check if product exists in db
    const product = await this.productRepository.findById(productId);
    if (!product) throw new ApplicationError("Product not found", 404);

    // check if its already rated
    const alreadyRated = product.ratings?.some((r) => r.userId === userId);

    // if a rating exists then update it or add a new ratings array and push a rating into it
    let result;
    if (alreadyRated) {
      result = await this.productRepository.updateRating(
        productId,
        userId,
        rating,
      );
    } else {
      result = await this.productRepository.addRating(productId, {
        userId,
        rating,
      });
    }

    if (result) {
      return res.status(200).json(result);
    } else {
      return res.status(500).json({ message: "Failed to add/update rating" });
    }
  }

  async filterProducts(req, res) {
    const { minPrice, maxPrice } = req.query;
    const filteredProducts = await this.productRepository.filter(
      minPrice,
      maxPrice,
    );
    if (filteredProducts) {
      return res.status(200).json(filteredProducts);
    } else {
      return res.status(404).json({ error: "Products not found" });
    }
  }

  updateProduct(req, res) {}

  deleteProduct(req, res) {}
}
