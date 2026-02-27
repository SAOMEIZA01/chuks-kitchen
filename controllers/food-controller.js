const { foods } = require("../data/store.js");

exports.getFoods = (req, res) => {
  const availableFoods = foods.filter(f => f.isAvailable);
  res.json(availableFoods);
};

exports.addFood = (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: "Name and price required" });
  }

  const newFood = {
    id: foods.length + 1,
    name,
    price,
    isAvailable: true
  };

  foods.push(newFood);

  res.status(201).json(newFood);
};