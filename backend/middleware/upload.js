const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "shopsphere/products",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
        transformation: [
            {
                width: 1000,
                height: 1000,
                crop: "limit",
                quality: "auto"
            }
        ]
    }
});

const upload = multer({
    storage
});

module.exports = upload;