import CartModel from "./cart.model.js";
import ProductModel from "../product/product.model.js";

export default class CartController {
  addToCart(req, res) {
    const userId = req.user.id;
    const { productId, quantity } = req.body;
    const cartItem = CartModel.addItem(userId, productId, quantity);

    if (cartItem) {
      return res.status(201).json({
        message: "Item added to cart",
        item: {
          id: cartItem.id,
          productId: cartItem.productId,
          quantity: cartItem.quantity,
        },
      });
    }
  }

  getCart(req, res) {
    const userId = req.user.id;
    const items = CartModel.getAll(userId);

    if (items.length === 0) {
      return res.status(200).json({ message: "Cart is empty" });
    }

    const cartItems = items.map((item) => {
      const product = ProductModel.get(item.productId);
      return {
        productId: item.productId,
        product: product
          ? {
              name: product.name,
              imageUrl: product.imageUrl,
              price: product.price,
            }
          : null,
        quantity: item.quantity,
      };
    });

    return res.status(200).json({ items: cartItems });
  }
}
