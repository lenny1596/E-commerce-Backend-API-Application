import crypto from "node:crypto";

export default class CartModel {
  constructor(userId, productId, quantity) {
    this.id = crypto.randomUUID();
    this.userId = userId;
    this.productId = productId;
    this.quantity = quantity;
  }

  static addItem(userId, productId, quantity) {
    // if the item already exists, update the quantity
    const existingItem = cart.find(
      (item) => item.userId === userId && item.productId === productId,
    );

    if (existingItem) {
      // update the quantity
      existingItem.quantity += quantity;
      return existingItem;
    }

    // if the item doesn't exist, add it
    const cartItem = new CartModel(userId, productId, quantity);
    cart.push(cartItem);
    return cartItem;
  }

  static getAll(userId) {
    return cart.filter((item) => item.userId === userId);
  }

  static delete(id, userId) {
    const index = cart.findIndex(
      (item) => item.id === id && item.userId === userId,
    );

    if (index === -1) {
      return false;
    } else {
      cart.splice(index, 1);
      return true;
    }
  }
}

// in-memory db for cart
const cart = [];
