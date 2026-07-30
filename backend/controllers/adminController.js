const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Category = require("../models/Category");


// Dashboard Statistics

exports.getDashboardStats = async(req,res,next)=>{

    try{


        const users = await User.countDocuments();


        const products = await Product.countDocuments();


        const categories = await Category.countDocuments();


        const orders = await Order.countDocuments();



        const revenueData = await Order.aggregate([

            {
                $match:{
                    paymentStatus:"Paid"
                }
            },


            {
                $group:{
                    _id:null,
                    totalRevenue:{
                        $sum:"$totalPrice"
                    }
                }
            }

        ]);



        const revenue =
        revenueData.length > 0
        ?
        revenueData[0].totalRevenue
        :
        0;



        res.json({

            success:true,

            stats:{

                users,

                products,

                categories,

                orders,

                revenue

            }

        });



    }catch(error){

        next(error);

    }

};
exports.getSalesAnalytics = async(req,res,next)=>{

    try{


        const sales =
        await Order.aggregate([


            {
                $match:{
                    paymentStatus:"Paid"
                }
            },


            {
                $group:{

                    _id:{
                        month:{
                            $month:"$createdAt"
                        },

                        year:{
                            $year:"$createdAt"
                        }

                    },


                    totalSales:{
                        $sum:"$totalPrice"
                    },


                    orders:{
                        $sum:1
                    }

                }

            },


            {
                $sort:{
                    "_id.year":1,
                    "_id.month":1
                }
            }


        ]);



        res.json({

            success:true,

            sales

        });



    }catch(error){

        next(error);

    }

};
exports.getRecentOrders = async(req,res,next)=>{

    try{


        const orders =
        await Order.find()
        .populate(
            "user",
            "name email"
        )
        .sort("-createdAt")
        .limit(10);



        res.json({

            success:true,

            orders

        });



    }catch(error){

        next(error);

    }

};