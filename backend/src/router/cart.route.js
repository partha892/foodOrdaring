import express from "express"
import { isloged } from "../middleware/auth.middleware.js"
import { addToCart, getCart, updateCartItem, removeFromCart, clearCart } from "../controller/cart.controller.js"

export const cartRouter = express.Router()

cartRouter.post("/add-to-cart", isloged, addToCart)
cartRouter.get("/cart", isloged, getCart)
cartRouter.put("/update", isloged, updateCartItem)
cartRouter.delete("/remove", isloged, removeFromCart)
cartRouter.delete("/clear", isloged, clearCart)



