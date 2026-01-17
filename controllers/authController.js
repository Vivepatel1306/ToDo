
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import userModel from "../models/userModel.js";

export const registerController = async (req, res) => {
    try {
        const { userName, password, email } = req.body;
        if (!userName || !password || !email) {
            return res.status(301).json({
                message: "Fill all the credentials"
                , success: false
            })
        }

        const existing = await userModel.findOne({ email })
        if (existing) {
            return res.status(200).json({
                message: "User existing",
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new userModel({
            userName, email, password: hashedPassword
        })

        await newUser.save()

        res.status(200).json({
            message: "User registered Succesfully ",
            user: {
                id: newUser._id,
                userName: newUser.userName,
                email: newUser.email,
            },
            success: true
        })

    } catch (error) {
        res.status(300).json({
            message: "Error in creating user",
            success: false,
            error
        })
        console.log(`Error in registering ${error}`)
    }
}


export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email })
        if (!user) {
            console.log("User not Found")
            return res.status(501).json({
                message: "User NOt Found",
                success: false
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(501).json({
                message: "Password is wrogn",
                success: false
            })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "2d" }
        )

        res.status(200).json({
            message: "User Loggged in Succesfully",
            success: true,
            token,
            user: {
                id: user._id,
                userName: user.userName
            }
        })

    }
    catch (error) {
        res.status(502).json({
            message: "Error while Login",
            success: false
        })
    }

}