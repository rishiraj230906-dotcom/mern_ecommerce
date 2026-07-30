const Review = require("../models/Review");
const Product = require("../models/Product");


// Add Review

exports.createReview = async(req,res,next)=>{

    try{

        const {
            rating,
            comment
        } = req.body;


        const product = await Product.findById(
            req.params.productId
        );


        if(!product){

            return res.status(404).json({
                success:false,
                message:"Product not found"
            });

        }


        const review = await Review.create({

            user:req.user._id,

            product:req.params.productId,

            rating,

            comment

        });



        await updateProductRating(
            req.params.productId
        );


        res.status(201).json({

            success:true,

            review

        });


    }catch(error){

        next(error);

    }

};




// Get Product Reviews

exports.getReviews = async(req,res,next)=>{

    try{

        const reviews = await Review.find({
            product:req.params.productId
        })
        .populate(
            "user",
            "name"
        );


        res.json({

            success:true,

            reviews

        });


    }catch(error){

        next(error);

    }

};




// Delete Review

exports.deleteReview = async(req,res,next)=>{

    try{

        const review = await Review.findById(
            req.params.id
        );


        if(!review){

            return res.status(404).json({

                success:false,
                message:"Review not found"

            });

        }



        if(
            review.user.toString() !== 
            req.user._id.toString()
        ){

            return res.status(403).json({

                success:false,
                message:"Not allowed"

            });

        }



        await review.deleteOne();



        await updateProductRating(
            review.product
        );



        res.json({

            success:true,

            message:"Review deleted"

        });


    }catch(error){

        next(error);

    }

};





// Update Product Rating

async function updateProductRating(productId){


    const reviews = await Review.find({
        product:productId
    });


    let rating = 0;


    if(reviews.length > 0){

        rating =
        reviews.reduce(
            (sum,item)=>sum+item.rating,
            0
        )
        /
        reviews.length;

    }



    await Product.findByIdAndUpdate(
        productId,
        {
            ratings:rating,
            numReviews:reviews.length
        }
    );

}