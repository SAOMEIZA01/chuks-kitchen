const { carts, orders, foods } = require("../data/store.js");

exports.createOrder = (req, res) => {
  const { userId } = req.body;

  const cart = carts.find(c => c.userId == userId);

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  // Validate availability again
  for (let item of cart.items) {
    const food = foods.find(f => f.id == item.foodId && f.isAvailable);
    if (!food) {
      return res.status(400).json({
        message: "Some items are unavailable"
      });
    }
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const newOrder = {
    id: orders.length + 1,
    userId,
    items: cart.items,
    total,
    status: "Pending"
  };

  orders.push(newOrder);

  cart.items = [];

  res.status(201).json(newOrder);
};

exports.getOrder = (req, res) => {
  const { id } = req.params;

  const order = orders.find(o => o.id == id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  res.json(order);
};

exports.updateStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = orders.find(o => o.id == id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = status;

  res.json({ message: "Status updated", order });
};