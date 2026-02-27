const router = require("express").Router();
const foodController = require("../controllers/food-controller.js");

router.get("/foods", foodController.getFoods);
router.post("/foods", foodController.addFood);

module.exports = router;