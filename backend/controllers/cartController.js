const Cart = require("../models/Cart");
const Product = require("../models/Product");


// Add Product

exports.addToCart = async(req,res,next)=>{

    try{

        const {productId, quantity}=req.body;


        const product = await Product.findById(productId);


        if(!product){

            return res.status(404).json({
                success:false,
                message:"Product not found"
            });

        }


        let cart = await Cart.findOne({
            user:req.user._id
        });


        if(!cart){

            cart = await Cart.create({
                user:req.user._id,
                items:[]
            });

        }


        const existingItem = cart.items.find(
            item =>
            item.product.toString() === productId
        );


        if(existingItem){

            existingItem.quantity += quantity || 1;

        }
        else{

            cart.items.push({

                product:productId,

                quantity:quantity || 1

            });

        }



        await calculateTotal(cart);


        await cart.save();



        res.json({

            success:true,

            cart

        });


    }catch(error){

        next(error);

    }

};
exports.getCart = async(req,res,next)=>{

    try{

        const cart = await Cart.findOne({
            user:req.user._id
        })
        .populate("items.product");


        res.json({

            success:true,

            cart

        });


    }catch(error){

        next(error);

    }

};
exports.updateCart = async(req,res,next)=>{

    try{

        const {quantity}=req.body;


        const cart = await Cart.findOne({
            user:req.user._id
        });


        const item = cart.items.find(
            item =>
            item.product.toString() === req.params.productId
        );


        if(!item){

            return res.status(404).json({

                success:false,

                message:"Item not found"

            });

        }


        item.quantity = quantity;


        await calculateTotal(cart);


        await cart.save();



        res.json({

            success:true,

            cart

        });


    }catch(error){

        next(error);

    }

};
exports.removeFromCart = async(req,res,next)=>{

    try{


        const cart = await Cart.findOne({
            user:req.user._id
        });


        cart.items =
        cart.items.filter(
            item =>
            item.product.toString()
            !== req.params.productId
        );


        await calculateTotal(cart);


        await cart.save();



        res.json({

            success:true,

            cart

        });


    }catch(error){

        next(error);

    }

};
exports.clearCart = async(req,res,next)=>{

    try{

        await Cart.findOneAndDelete({
            user:req.user._id
        });


        res.json({

            success:true,

            message:"Cart cleared"

        });


    }catch(error){

        next(error);

    }

};
async function calculateTotal(cart){

    let total = 0;


    for(const item of cart.items){

        const product =
        await Product.findById(
            item.product
        );


        total += product.price * item.quantity;

    }


    cart.totalPrice = total;

}