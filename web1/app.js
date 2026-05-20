
// Importaciones
const express = require('express');

const path = require('path');

const app = express();

const productRoutes = require('./src/routes/productRoute');

const session = require('express-session');


app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'mysecretkey',
  resave: false,
  saveUninitialized: true
})); 

app.use((req, res, next) => {

    if (!req.session.cart) {
        req.session.cart = [];
    }

    res.locals.cart = req.session.cart;

    next();

});

app.use("/", productRoutes);
// Configuración EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views/pages'));

// Middleware para manejar datos de formularios

app.use(express.urlencoded({ extended: true }));

// Server
app.listen(3001, () => {
  console.log("Server is Ready! 🫡");
});



