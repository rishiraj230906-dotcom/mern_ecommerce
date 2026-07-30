const Product = require("../models/Product");
// Get all products
// Get all products with filters

exports.getProducts = async (req, res, next) => {

    try {

        const {
            keyword,
            category,
            brand,
            minPrice,
            maxPrice,
            rating,
            sort,
            page = 1,
            limit = 10
        } = req.query;


        let query = {};


        // Search

        if (keyword) {

            query.name = {
                $regex: keyword,
                $options: "i"
            };

        }


        // Category filter

        if (category) {

            query.category = category;

        }


        // Brand filter

        if (brand) {

            query.brand = brand;

        }


        // Price filter

        if (minPrice || maxPrice) {

            query.price = {};

            if (minPrice) {
                query.price.$gte = Number(minPrice);
            }

            if (maxPrice) {
                query.price.$lte = Number(maxPrice);
            }

        }


        // Rating filter

        if (rating) {

            query.ratings = {
                $gte: Number(rating)
            };

        }


        let productsQuery = Product.find(query);


        // Sorting

        if (sort === "priceLow") {

            productsQuery = productsQuery.sort("price");

        }
        else if (sort === "priceHigh") {

            productsQuery = productsQuery.sort("-price");

        }
        else if (sort === "newest") {

            productsQuery = productsQuery.sort("-createdAt");

        }
        else if (sort === "popular") {

            productsQuery = productsQuery.sort("-sold");

        }
        else {

            productsQuery = productsQuery.sort("-createdAt");

        }



        // Pagination

        const skip = (page - 1) * limit;


        const products = await productsQuery
            .skip(skip)
            .limit(Number(limit))
            .populate("category");



        const total = await Product.countDocuments(query);



        res.json({

            success: true,

            total,

            page: Number(page),

            pages: Math.ceil(total / limit),

            products

        });


    } catch(error) {

        next(error);

    }

};
exports.getFeaturedProducts = async(req,res,next)=>{

    try{

        const products = await Product.find({
            isFeatured:true
        })
        .populate("category")
        .limit(8);


        res.json({

            success:true,
            products

        });


    }catch(error){

        next(error);

    }

};
exports.getSingleProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(
            req.params.id
        )
            .populate("category");

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        res.json({

            success: true,
            product

        });
    } catch (error) {
        next(error);
    }
};
exports.createProduct = async (req, res, next) => {
    try {
        const images = [];
        if (req.files) {
            req.files.forEach(file => {
                images.push({
                    public_id: file.filename,
                    url: file.path
                });
            });
        }
        const product = await Product.create({
            ...req.body,
            images
        });
        res.status(201).json({
            success: true,
            product
        });
    } catch (err) {
        next(err);
    }
};
exports.updateProduct = async (req, res, next) => {
    try {
        let product = await Product.findById(
            req.params.id
        );
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );
        res.json({

            success: true,
            product
        });
    } catch (error) {
        next(error);
    }
};
exports.deleteProduct = async (req, res, next) => {

    try {

        const product = await Product.findById(
            req.params.id
        );


        if (!product) {

            return res.status(404).json({

                success: false,
                message: "Product not found"

            });

        }


        await product.deleteOne();


        res.json({

            success: true,
            message: "Product deleted"

        });



    } catch (error) {

        next(error);

    }

};