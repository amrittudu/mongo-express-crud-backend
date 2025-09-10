const express = require('express');
const route = express.Router();
const Product = require('../models/product.model');
const productController = require('../controllers/product.controller');

route.get('/', (req,res) => {
    res.send('from home page');
});

//fetch all products
route.get('/api/products', productController.getProducts );

//update a product using post
route.post('/api/products/update/:id', productController.updateProduct );

//update a product using put

route.put('/api/products/update/:id', productController.updateProductUsingPut );

//product filters
route.get('/api/products/filters', productController.productFilter);

//get a product by id
route.get('/api/products/:id', productController.getProductById);

//add a new product
route.post('/api/products', productController.addProduct)


route.delete('/api/products/:id', productController.deleteProduct)

module.exports = route;
