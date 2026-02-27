const { carts, foods } = require("../data/store.js");

exports.addToCart = (req, res) => {
  const { userId, foodId, quantity } = req.body;

  const food = foods.find(f => f.id == foodId && f.isAvailable);
  if (!food) {
    return res.status(400).json({ message: "Food unavailable" });
  }

  let cart = carts.find(c => c.userId == userId);

  if (!cart) {
    cart = { userId, items: [] };
    carts.push(cart);
  }

  cart.items.push({
    foodId,
    quantity,
    price: food.price
  });

  res.json({ message: "Added to cart" });
};

exports.viewCart = (req, res) => {
  const { userId } = req.params;

  const cart = carts.find(c => c.userId == userId);

  if (!cart) {
    return res.json({ message: "Cart is empty" });
  }

  res.json(cart);
};

exports.clearCart = (req, res) => {
  const { userId } = req.body;

  const cart = carts.find(c => c.userId == userId);

  if (!cart) {
    return res.status(400).json({ message: "No cart found" });
  }

  cart.items = [];

  res.json({ message: "Cart cleared" });
};