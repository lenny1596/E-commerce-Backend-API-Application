// import product model
import ProductModel from "./product.model.js";

export default class ProductController {
  // methods
  getProduct(req, res) {
    const { id } = req.params;
    const product = ProductModel.get(id);
    if (product) {
      res.status(200).json(product);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  }

  getAllProducts(req, res) {
    const products = ProductModel.getAll();
    if (products) {
      res.status(200).json(products);
    } else {
      res.status(404).json({ error: "Products not found" });
    }
  }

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

  rateProduct(req, res) {}

  updateProduct(req, res) {}

  filterProducts(req, res) {
    const { minPrice, maxPrice } = req.query;
    const filteredProducts = ProductModel.filter(minPrice, maxPrice);
    if (filteredProducts) {
      res.status(200).json(filteredProducts);
    } else {
      res.status(404).json({ error: "Products not found" });
    }
  }

  deleteProduct(req, res) {}
}
