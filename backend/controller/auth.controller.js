import { User } from "../models/user.model.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

// generation token ui=sing jwt

const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            tokenVersion: user.tokenVersion

        },
        process.env.JWT_SECRET,
        { expiresIn: "30d" }
    );
};


export const registerUser = async function (req, res) {
    /*
    import  user model
    take input and destructure it name, email,password
    check if the user is already exist or not
    hash passowrd using bcrypt
    it not exist then
    store hashed password and all user data
    */

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({
            email
        });
        // console.log(existingUser)
        if (existingUser) {

            return res.status(401).json({
                message: "email is already registered , plaese give new email or login",
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)

        const user = await User.create({
            name,
            email,
            password: hashPassword
        });

        if (user) {
            //  feature task sending a welcome mail

            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user)
            })

        } else {
            res.status(401).json({
                error: "failed to create user"
            })
        }

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
        });
        console.log(error);
    }

}

export const loginUser = async function (req, res) {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({
            email
        });

        if (user && (await bcrypt.compare(password, user.password))) {
            res.status(200).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user)
            });
        } else {
            res.status(400).json({
                message: "Invalid email or Password"
            });
        }

    } catch (error) {
        res.status(500).json({
            message: "server error in user login , please try again later",
        });

        console.log("server", error.message);
    }

}

export const me = async function (req, res) {
    try {

        return res.status(200).json({
            user: req.user
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "error while getting the user profile ",
        });
    }
}


export const logoutUser = async function (req, res) {

    try {

        await User.findByIdAndUpdate(req.user._id, {
            $inc: {
                tokenVersion: 1
            }
        });
        return res.status(200).json({
            message: "Logged out successfully"
        });
    } catch (error) {
        console.log("Logout error:", error.message);

        return res.status(500).json({
            message: "Logout failed"
        });
    }

}