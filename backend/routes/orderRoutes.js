const express = require("express");

const router = express.Router();


const {

createOrder,
myOrders,
getOrder,
getAllOrders,
updateOrderStatus

}=require("../controllers/orderController");


const {
protect,
admin
}=require("../middleware/auth");



router.post(
"/",
protect,
createOrder
);



router.get(
"/myorders",
protect,
myOrders
);



router.get(
"/:id",
protect,
getOrder
);



router.get(
"/admin/all",
protect,
admin,
getAllOrders
);



router.put(
"/admin/:id",
protect,
admin,
updateOrderStatus
);



module.exports = router;