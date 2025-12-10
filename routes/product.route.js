const express = require("express");
const router = express.Router();
const Product = require("../models/product.model.js");
const {createProduct,getProducts,getSingleProduct,updateProduct,deleteProduct} = require("../controllers/product.controller.js");


router.post('/',createProduct);

router.get('/',getProducts);

router.get('/:id',getSingleProduct);

router.put('/:id',updateProduct);

router.delete('/:id',deleteProduct);

router.post('/',createProduct);

module.exports = router;