const express = require("express");

const router = express.Router();


const {
    addToCart,
    getCart,
    updateCart,
    removeFromCart,
    clearCart

}=require("../controllers/cartController");


const {
    protect
}=require("../middleware/auth");



router.use(protect);



router.post(
    "/",
    addToCart
);


router.get(
    "/",
    getCart
);


router.put(
    "/:productId",
    updateCart
);


router.delete(
    "/:productId",
    removeFromCart
);


router.delete(
    "/",
    clearCart
);



module.exports = router;