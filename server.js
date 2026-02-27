const express = require("express");
const app = express();

app.use(express.json());

// Routes
app.use("/api", require("./routes/user-routes"));
app.use("/api", require("./routes/food-routes"));
app.use("/api", require("./routes/cart-routes"));
app.use("/api", require("./routes/order-routes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});