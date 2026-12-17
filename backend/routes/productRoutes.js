const express = require("express");

const router = express.Router();

const {getProducts,
    getProductsById,
    createProduct,
    updateProduct,
    deleteProduct,
    updateStock
} = require("../controllers/productcontroller");

//get ALL Products
router.get("/" ,getProducts)

//get SINGLE Product
router.get("/:id",getProductsById)

//create Product
router.post("/",createProduct)

//update Product
router.put("/:id",updateProduct);

//delete product
router.delete("/:id", deleteProduct);

//stock change
router.patch("/:id/stocks" , updateStock)

module.exports = router;