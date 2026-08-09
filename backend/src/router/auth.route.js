import express from "express"
import { login, logout, profile, Register } from "../controller/auth.controller.js"
import { isloged } from "../middleware/auth.middleware.js"

export const userRoutr = express.Router()

userRoutr.post("/register" , Register)
userRoutr.post("/login" , login)
userRoutr.get("/profile" , isloged,profile)
userRoutr.get("/logout" , isloged,logout)