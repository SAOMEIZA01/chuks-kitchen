const router = require("express").Router();
const cartController = require("../controllers/cart-controller.js");

router.post("/cart/add", cartController.addToCart);
router.get("/cart/:userId", cartController.viewCart);
router.post("/cart/clear", cartController.clearCart);

module.exports = router;