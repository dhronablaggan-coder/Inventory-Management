const {randomUUID} = require("crypto");
const Product = require("../models/ProductModels");


//get all products
const getProducts = async (req,res)=>{
    try{
        const products = await Product.find();
        res.json(products);
    }
    catch(err){
        res.status(500).json({message:"failed to fetch products"});
    }
}


//get single product 

const getProductsById = async (req,res)=>{
  try{
    const product = await Product.find(req.params.id)
    res.json(product);
  }
    catch(err){
        res.status(404).json({message:"failed error"})
}
}



//create product 

const createProduct =async (req,res)=>{
    try{
    const {name,price,category,quantity}=req.body;



const newProduct = await Product.create({
    
    name,
    price,
    category,
    quantity
});

res.status(201).json(newProduct);
    }
    catch(err){
        res.status(500).json({message:"failed to create product"});
    }
}


// update Product

const updateProduct = async (req,res)=>{
    try{
    const {name,price,category,quantity}=req.body;
    const product = await Product.findById(req.params.id);

    if(!product){
        return res.status(404).json({message:"not found error bro"})
    }

    // update existing product

    product.name = name;
    product.price = price;
    product.category = category;
    product.quantity = quantity;

    await product.save();

    res.json(product);
} catch(err){
        res.status(500).json({message:"failed to create product" , err: err.message});
    }
}



// delete product

const deleteProduct= async (req,res)=>{
    try{
        const product = await Product.findByIdAndDelete(req.params.id);

        if(!product){
            res.status(404).json({message:"product not found"});
        }

        res.json({message:"deleted sucessfully"});
    }
    catch(err){
        res.status(500).json({messsage:"failed to delete" , err: err.message})
    }
    
}

//stock change

const updateStock = async (req,res)=>{
   try{
    const {delta} = req.body;

    if(delta !== 1 && delta !== -1){
        return res.status(400).json({message:"delta must be 1 or -1"})
    }

    const product = await Product.findById(req.params.id);

    if(!product){
        return res.status(400).json({message:"error"})
    }

    // new quantity calculate
    const newQuantity = product.quantity + delta;
    if(newQuantity < 0 ){
        return res.status(400).json({message:"quantity can not be less than zero"})
    }

    //new quantity set krna

    product.quantity = newQuantity;
    await product.save();
     res.json(product);
}catch(error){
    res.status(500).json({message:"failed error"})
}
}

module.exports = {
    getProducts,
    getProductsById,
    createProduct,
    updateProduct,
    deleteProduct,
    updateStock

}