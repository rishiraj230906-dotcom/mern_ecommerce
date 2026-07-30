const express = require("express");

const router = express.Router();


const {
    createReview,
    getReviews,
    deleteReview

}=require("../controllers/reviewController");


const {
    protect
}=require("../middleware/auth");



// Get reviews

router.get(
    "/:productId",
    getReviews
);


// Create review

router.post(
    "/:productId",
    protect,
    createReview
);


// Delete review

router.delete(
    "/:id",
    protect,
    deleteReview
);



module.exports = router;