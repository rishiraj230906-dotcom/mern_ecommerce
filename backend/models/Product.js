const mongoose = require("mongoose");


const productSchema = new mongoose.Schema(
    {

        name: {
            type: String,
            required: true,
            trim: true
        },


        description: {
            type: String,
            required: true
        },


        price: {
            type: Number,
            required: true
        },


        discountPrice: {
            type: Number
        },


        images: [
            {
                public_id: String,
                url: String
            }
        ],


        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },


        stock: {
            type: Number,
            default: 0
        },


        brand: {
            type: String
        },


        ratings: {
            type: Number,
            default: 0
        },


        numReviews: {
            type: Number,
            default: 0
        },


        isFeatured: {
            type: Boolean,
            default: false
        },


        sold: {
            type: Number,
            default: 0
        }

    },
    {
        timestamps:true
    }
);


module.exports = mongoose.model(
    "Product",
    productSchema
);