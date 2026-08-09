import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const Register = async (req, res) => {
    try {
        const { name, email, password, role, phone, } = req.body
        if (!name) {
            return res.status(404).json({
                message: "name is requered",
                error: true
            })
        }
        if (!email) {
            return res.status(404).json({
                message: "email is requered",
                error: true
            })
        }
        if (!password) {
            return res.status(404).json({
                message: "password is requered",
                error: true
            })
        }
        if (!role) {
            return res.status(404).json({
                message: "role is requered",
                error: true
            })
        }
        if (!phone) {
            return res.status(404).json({
                message: "role is requered",
                error: true
            })
        }

        const exsistingUser = await User.findOne({ email })

        if (exsistingUser) {
            return res.status(400).json({
                message: "user already exsist",
                error: true
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
            phone
        })

        return res.status(200).json({
            message: "Register sucessfull",
            user,
            error: false
        })

    } catch (error) {
        console.error("Register Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};


export const login = async (req, res) => {
    try {

        const { email, password } = req.body
        if (!email) {
            return res.status(404).json({
                message: "email is requered",
                error: true
            })
        }
        if (!password) {
            return res.status(404).json({
                message: "password is requered",
                error: true
            })
        }

        const findUser = await User.findOne({ email })
        if (!findUser) {
            return res.status(400).json({
                message: "This email is not Registerd ",
                error: true
            })
        }

        const isMatch = await bcrypt.compare(password, findUser.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            { id: findUser._id, role: findUser.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });


        return res.status(200).json({
            message: "user Login Sucessfull",
            findUser,
            error: false
        })


    } catch (error) {
        console.error("login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};




export const profile = async (req, res) => {
    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        console.error("profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};



export const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });




    } catch (error) {
        console.error("logout Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};