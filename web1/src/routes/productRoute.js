const express = require("express");

const router = express.Router();

const controller = require("../controllers/productController");

router.get("/", controller.home);

module.exports = router;

router.get("/", controller.home);

router.get("/cart", controller.cart);

router.get("/checkout", controller.checkout);

router.get("/login", controller.login);

router.get("/register", controller.register);

router.get("/search", controller.search);

router.get("/products", controller.products);

router.get("/products/:id", controller.detail);

router.post("/cart/add/:id", controller.addCart);

router.post("/cart/increase", controller.increase);

router.post("/cart/decrease", controller.decrease);

router.post("/cart/remove", controller.remove);

router.get("/error", controller.error);

router.post("/register", controller.processRegister);
