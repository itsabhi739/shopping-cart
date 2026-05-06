const express = require("express");
const Product = require("../mongoose/models/product");

const router = new express.Router();

router.get("/products/get",async(req,res)=>{
    try{
        const products = await Product.find();
        if(!products ||products.length === 0){
            return res.status(400).send({error:"Product not found"})
        }
        return res.status(200).send(products);
    }catch(e){
        return res.status(400).send({error:"Unable to fetch products"})
    }
})

router.post("/cart/add/:id",async(req,res)=>{
    try{
        let id  = req.params.id;
        const product = await Product.findById(id);
        if(!product){
            return res.status(400).send({error:"Product not found"});
        }
        if(product.inCart){
            return res.status(403).send({error:"Product already present in the cart"});
        }
        if(product.quantity<=0){
            return res.status(403).send({error:"Product out of stock"});
        }
        product.inCart = true;
        product.cartQty+=1;
        product.quantity-=1;
        await product.save();
    return res.status(200).send({
      message: "Product added to cart successfully",
      product
    });
    }catch(e){
        return res.status(400).send({error:"Failed to add product in the cart"});
    }
})



router.patch('/cart/update/:id',async(req,res)=>{
    try{
        const product = await Product.findById(req.params.id);
        const {action} = req.body;
        if(!product){ 
            return res.status(400).send({error:"Product not found"})
        }
        if(!product.inCart){
            return res.status(403).send({error:"Product is not in cart"})
        }
        if(action === "inc")
        {
            if(product.quantity<=0){
                return res.status(403).send({error:"Product out of stock, cannot increase quantity"})
            }
            product.cartQty+=1;
            product.quantity-=1
        }
        if(action === 'dec'){
            if(product.cartQty<=1){
                return res.status(403).send({error:"Product quantity should be minimum 1"})
            }
            product.cartQty-=1;
            product.quantity+=1
        }
        await product.save();
        return res.status(200).send(product);

    }catch(e){

   console.log("ERROR => ", e);

   return res.status(400).send({
      error:e.message
   });
}
})


router.delete('/cart/remove/:id',async(req,res)=>{
    try {
        const product = await Product.findById(req.params.id)
        if(!product){
            return res.status(400).send({error:"Product not found"})
        }
        if(!product.inCart){
            return res.status(403).send({error:"Product not found in cart"})
        }
        product.quantity+=product.cartQty;
        product.cartQty = 0;
        product.inCart = false;
        await product.save();
        return res.status(200).send({message:"Successfully removed from the cart"});
    } catch (error) {
        return res.status(400).send({error:"Failed to remove from the cart"});
    }
})




console.log("✅ Cart router loaded");

module.exports = router;