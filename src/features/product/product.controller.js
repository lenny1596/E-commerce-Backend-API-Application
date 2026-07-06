// import product model
import ProductModel from "./product.model.js";

export default class ProductController {
  // methods
  getProduct(req, res) {
    const { id } = req.params;
    const product = ProductModel.get(id);
    if (product) {
      return res.status(200).json(product);
    } else {
      return res.status(404).json({ error: "Product not found" });
    }
  }

  getAllProducts(req, res) {
    const products = ProductModel.getAll();
    if (products) {
      return res.status(200).json(products);
    } else {
      return res.status(404).json({ error: "Products not found" });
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
      return res.status(201).json(newProduct);
    } else {
      return res.status(500).json({ error: "Error creating product" });
    }
  }

  rateProduct(req, res) {
    const userId = req.user.id;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized user" });
    }
    
    const { rating, productId } = req.body;
    const result = ProductModel.rate(userId, productId, rating);
    if (result.success) {
      return res.status(200).json({ message: "Rating added" });
    } else {
      return res.status(400).json({ error: result.error });
    }
  }

  updateProduct(req, res) {}

  filterProducts(req, res) {
    const { minPrice, maxPrice } = req.query;
    const filteredProducts = ProductModel.filter(minPrice, maxPrice);
    if (filteredProducts) {
      return res.status(200).json(filteredProducts);
    } else {
      return res.status(404).json({ error: "Products not found" });
    }
  }

  deleteProduct(req, res) {}
}
