const { parse } = require("uuid");
const productos = require("../models/productModel");

const home = (req, res) => {

    res.render("index", {
        productos,
    });

};
// BUSCADOR
const search = (req, res) => {

    const query = (req.query.q || "").toLowerCase();

    const resultados = productos.filter(p =>
        p.nombre.toLowerCase().includes(query)
    );

    res.render("index", {
        productos: resultados,
    });

};

// LISTADO
const products = (req, res) => {

    res.render("index", {
        productos,
    });

};

// DETALLE
const detail = (req, res) => {

    const producto = productos.find(
        p => p.id == req.params.id
    );

    if (!producto) {

        const sugeridos = productos
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);

        return res.status(404).render("error", {
            mensaje: "Producto no encontrado",
            sugeridos
        });
    }

    const relacionados = productos
        .filter(p =>
            p.categoria === producto.categoria &&
            p.id != producto.id
        )
        .slice(0, 4);

    res.render("products", {
        producto,
        relacionados,
    });

};

// AGREGAR AL CARRITO
const addCart = (req, res) => {

    const id = parseInt(req.params.id);

    const cart = req.session.cart;

    const item = cart.find(
        p => p.productId === id
    );

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            productId: id,
            quantity: 1
        });
    }

    res.redirect("/cart");
};

const cart = (req, res) => {

    const cartProducts = req.session.cart.map(item => {

        const producto = productos.find(
            p => p.id === item.productId
        );

        return {
            producto,
            quantity: item.quantity
        };

    });

    res.render("cart", {
        cart: cartProducts
    });

};

const increase = (req, res) => {

    const id = parseInt(req.body.id);

    const item = req.session.cart.find(
        p => p.productId === id
    );

    if(item){
        item.quantity++;
    }

    res.redirect("/cart");

};

const decrease = (req, res) => {

    const id = parseInt(req.body.id);

    const item = req.session.cart.find(
        p => p.productId === id
    );

    if(item && item.quantity > 1){
        item.quantity--;
    }

    res.redirect("/cart");

};

const remove = (req, res) => {

    const id = parseInt(req.body.id);

    req.session.cart =
        req.session.cart.filter(
            p => p.productId !== id
        );

    res.redirect("/cart");

};

const checkout = (req, res) => {

    res.render("checkout");

};

const login = (req, res) => {

    res.render("login");

};

const register = (req, res) => {

    res.render("register");

};

const processRegister = (req, res) => {

    console.log(req.body);

    res.redirect("/login");

};

const error = (req, res) => {

    const producto = productos.find(p => p.id == req.params.id);

    if (!producto) {
        return res.render("error", {
            mensaje: "Este producto no está disponible",
            sugeridos: productos.slice(0, 2)
        });
    }

    res.render("detalle", { producto });

};

const sugeridos = (req, res) => {

  const sugeridos = productos
    .sort(() => 0.5 - Math.random())
    .slice(0, 2);

  res.status(404).render("error", {
    mensaje: "La página no existe",
    sugeridos
  });
};

module.exports = {
    home,
    cart,
    checkout,
    login,
    register,
    search,
    products,
    detail,
    addCart,
    increase,
    decrease,
    remove,
    error,
    sugeridos,
    processRegister
};