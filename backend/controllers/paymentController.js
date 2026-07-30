const razorpay = require("../config/razorpay");
const Order = require("../models/Order");
const crypto = require("crypto");


// Create Razorpay Order

exports.createRazorpayOrder = async (req, res, next) => {

    try {

        const order = await Order.findById(
            req.params.orderId
        );


        if (!order) {

            return res.status(404).json({
                success: false,
                message: "Order not found"
            });

        }


        const options = {

            amount: order.totalPrice * 100,

            currency: "INR",

            receipt:
                order._id.toString()

        };


        const razorpayOrder =
            await razorpay.orders.create(options);



        order.razorpayOrderId =
            razorpayOrder.id;


        await order.save();



        res.json({

            success: true,

            razorpayOrder

        });



    } catch (error) {

        next(error);

    }

};


exports.verifyPayment = async (req, res, next) => {

    try {


        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;



        const body =
            razorpay_order_id +
            "|" +
            razorpay_payment_id;



        const expectedSignature =
            crypto
                .createHmac(
                    "sha256",
                    process.env.RAZORPAY_KEY_SECRET
                )
                .update(body)
                .digest("hex");



        if (expectedSignature !== razorpay_signature) {

            return res.status(400).json({

                success: false,

                message: "Payment verification failed"

            });

        }



        const order =
            await Order.findOne({

                razorpayOrderId:
                    razorpay_order_id

            });



        order.paymentStatus = "Paid";
        await sendEmail({

            email: req.user.email,

            subject: "Payment Successful",

            message: `

    <h2>Payment Received ✅</h2>

    <p>
    Your payment was successful.
    Your order is being processed.
    </p>

    `

        });
        order.razorpayPaymentId =
            razorpay_payment_id;

        order.razorpaySignature =
            razorpay_signature;


        await order.save();



        res.json({

            success: true,

            message: "Payment successful",

            order

        });



    } catch (error) {

        next(error);

    }

};