const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const sendEmail = require("../utils/sendEmail");
// Create Order

exports.createOrder = async (req, res, next) => {

    try {


        const cart = await Cart.findOne({
            user: req.user._id
        })
            .populate("items.product");


        if (!cart || cart.items.length === 0) {

            return res.status(400).json({

                success: false,
                message: "Cart is empty"

            });

        }



        const orderItems =
            cart.items.map(item => ({

                product: item.product._id,

                name: item.product.name,

                image: item.product.images[0]?.url,

                price: item.product.price,

                quantity: item.quantity

            }));



        const order = await Order.create({

            user: req.user._id,

            orderItems,

            shippingAddress: req.body.shippingAddress,

            paymentMethod: req.body.paymentMethod,

            totalPrice: cart.totalPrice

        });



        // Reduce stock

        for (const item of cart.items) {

            await Product.findByIdAndUpdate(
                item.product._id,
                {
                    $inc: {
                        stock: -item.quantity,
                        sold: item.quantity
                    }
                }
            );

        }



        // Clear cart

        await Cart.findOneAndDelete({
            user: req.user._id
        });



        res.status(201).json({

            success: true,

            order

        });
        await sendEmail({

            email: req.user.email,

            subject: "Order Placed Successfully",

            message: `

    <h2>Thank you for your order!</h2>

    <p>
    Your order ID:
    ${order._id}
    </p>

    <p>
    Total Amount:
    $${order.totalPrice}
    </p>

    `
        });


    } catch (error) {

        next(error);

    }

};
exports.myOrders = async (req, res, next) => {

    try {


        const orders = await Order.find({

            user: req.user._id

        })
            .populate(
                "orderItems.product"
            );



        res.json({

            success: true,

            orders

        });



    } catch (error) {

        next(error);

    }

};
exports.getOrder = async (req, res, next) => {

    try {


        const order = await Order.findById(
            req.params.id
        )
            .populate("user", "name email");



        if (!order) {

            return res.status(404).json({

                success: false,
                message: "Order not found"

            });

        }



        res.json({

            success: true,

            order

        });



    } catch (error) {

        next(error);

    }

};
exports.getAllOrders = async (req, res, next) => {

    try {


        const orders = await Order.find()
            .populate(
                "user",
                "name email"
            );


        res.json({

            success: true,

            orders

        });


    } catch (error) {

        next(error);

    }

};
exports.updateOrderStatus = async (req, res, next) => {

    try {


        const order =
            await Order.findById(
                req.params.id
            );


        if (!order) {

            return res.status(404).json({

                success: false,
                message: "Order not found"

            });

        }



        order.orderStatus =
            req.body.status;



        if (req.body.status === "Delivered") {

            order.deliveredAt =
                Date.now();

        }
        await order.save();
        await sendEmail({

            email: order.user.email,

            subject: "Order Status Updated",

            message: `

    <h2>Your order status changed</h2>

    <p>
    Current Status:
    ${order.orderStatus}
    </p>

    `

        });
        res.json({

            success: true,

            order

        });


    } catch (error) {

        next(error);

    }

};