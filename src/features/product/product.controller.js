// import product model
import ProductModel from "./product.model.js";

export default class ProductController {
  // methods
  getProduct(req, res) {}

  getAllProducts(req, res) {
    const products = ProductModel.getAll();
    if (products) {
      res.status(200).json(products);
    } else {
      res.status(404).json({ error: "Products not found" });
    }
  }

  rateProduct(req, res) {}

  createProduct(req, res) {
    const { name, description, category, sizes, price } = req.body;
    const product = {
      name,
      description,
      imageUrl: req.file.filename,
      category,
      sizes: sizes.split(","),
      price: parseFloat(price),
    };

    const newProduct = ProductModel.add(product);

    if (newProduct) {
      res.status(201).json(newProduct);
    } else {
      res.status(500).json({ error: "Error creating product" });
    }
  }

  updateProduct(req, res) {}

  deleteProduct(req, res) {}
}
