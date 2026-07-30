const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");
exports.registerUser = async (req, res, next) => {

    try {

        const { name, email, password } = req.body;

        const exists = await User.findOne({ email });

        if (exists) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const user = await User.create({
            name,
            email,
            password
        });

        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
        await sendEmail({

            email: user.email,

            subject: "Welcome to ShopSphere",

            message: `
                <h2>Welcome ${user.name} 🎉</h2>

                <p>
                Thanks for creating an account with ShopSphere.
                Start exploring our latest products.
                </p>
            `
        });

    } catch (err) {

        next(err);

    }

};

exports.loginUser = async (req, res, next) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email }).select("+password");

        if (!user) {

            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });

        }

        const match = await user.matchPassword(password);

        if (!match) {

            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });

        }

        const token = generateToken(user._id);

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {

        next(err);

    }

};
exports.getProfile = async (req, res) => {

    res.json({

        success: true,

        user: req.user

    });

};