const express = require("express");
const upload = require("../middleware/upload");
const router = express.Router();

const {
    getProducts,
    getSingleProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    getFeaturedProducts

}=require("../controllers/productController");
const {
protect,
admin
}=require("../middleware/auth");
router.get("/",getProducts);
router.get("/featured",getFeaturedProducts);
router.get("/:id",getSingleProduct);
router.post(
    "/",
    protect,
    admin,
    upload.array("images", 5),
    createProduct
);

router.put(
"/:id",
protect,
admin,
updateProduct
);

router.delete(
"/:id",
protect,
admin,
deleteProduct
);

module.exports=router;