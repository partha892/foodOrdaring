import Cart from "../models/cart.model.js";
import Food from "../models/food.model.js";

export const addToCart = async (req, res) => {
    try {
        // ✔ Validate foodId
        const { foodId, quantity } = req.body;
        if (!foodId || !quantity) {
            return res.status(400).json({
                success: false,
                message: "Food ID and quantity are required",
            });
        }
        // ✔ Find food
        const food = await Food.findById(foodId);
        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found",
            });
        }
        // ✔ Find user's cart
        const userId = req.user.id; // Assuming user ID is available in req.user
        let cart = await Cart.findOne({ user: userId });

        // ✔ Create cart if not exists
        if (!cart) {
            cart = await Cart.create({
                user: userId,
                items: [],
                totalPrice: 0,
            });
        }

        // ✔ Check if item already exists
        const existingItemIndex = cart.items.findIndex((item) => item.foodId.equals(foodId));
        if (existingItemIndex !== -1) {
            // ✔ Increase quantity
            cart.items[existingItemIndex].quantity += quantity;
        } else {
            // ✔ Add new item
            cart.items.push({
                foodId,
                quantity,
                price: food.price,
            });
        }

        // ✔ Recalculate total price
        cart.totalPrice = cart.items.reduce((total, item) => {
            return total + item.quantity * item.price;
        }, 0);
        // ✔ Save
        await cart.save();
        // ✔ Return response
        return res.status(200).json({
            success: true,
            message: "Item added to cart successfully",
            cart,
        });


    } catch (error) {
        console.error("Add to Cart Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while updating cart",
            error: error.message,
        });
    }
};

export const getCart = async (req, res) => {
    try {
        const userId = req.user.id; // Assuming user ID is available in req.user
        const cart = await Cart.findOne({ user: userId }).populate("items.foodId");
        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found for the user"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Cart fetched successfully",
            cart,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch cart",
            error: error.message,
        });
    }
};

export const updateCartItem = async (req, res) => {
    try {

        //         Get User ID
        const user = req.user.id;
        if (!user) {
            return res.status(401).json({
                message: "user ont loged in",
                error: true
            })
        }

        // ✔ Validate Food ID
        const { foodId, quantity } = req.body;
        if (!foodId || quantity === undefined) {
            return res.status(400).json({
                success: false,
                message: "Food ID and quantity are required",
            });
        }

        // ✔ Validate Quantity
        if (quantity < 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity cannot be negative",
            });
        }

        // ✔ Find User Cart
        const userCart = await Cart.findOne({ user: user });
        if (!userCart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found for the user",
            });
        }

        // ✔ Find Food Inside Cart
        const itemIndex = userCart.items.findIndex(
            (item) => item.foodId.toString() === foodId.toString()
        );

        // ✔ Food Exists?
        if (itemIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "Food item not found in cart",
            });
        }

        // ✔ Update Quantity / Remove Item
        if (quantity === 0) {
            userCart.items.splice(itemIndex, 1);
        } else {
            userCart.items[itemIndex].quantity = quantity;
        }
        userCart.totalPrice = userCart.items.reduce((total, item) => {
            return total + item.quantity * item.price;
        }, 0);

        // ✔ Save Cart
        await userCart.save();

        // ✔ Return Updated Cart
        return res.status(200).json({
            success: true,
            message: "Cart updated successfully",
            cart: userCart,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update cart item",
            error: error.message,
        });
    }
};

export const removeFromCart = async (req, res) => {
    try {
        //         Get User ID
        const user = req.user.id;
        if (!user) {
            return res.status(401).json({
                message: "user ont loged in",
                error: true
            })
        }

        // ✔ Validate Food ID
        const { foodId } = req.body;
        if (!foodId) {
            return res.status(400).json({
                success: false,
                message: "Food ID is required",
            });
        }



        // ✔ Find User Cart
        const userCart = await Cart.findOne({ user: user });
        if (!userCart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found for the user",
            });
        }

        // ✔ Find Food Inside Cart
        const itemIndex = userCart.items.findIndex(
            (item) => item.foodId.toString() === foodId.toString()
        );

        // ✔ Food Exists?
        if (itemIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "Food item not found in cart",
            });
        }

        // ✔ Remove Item
        userCart.items.splice(itemIndex, 1);

        // total Price Recalculation
        userCart.totalPrice = userCart.items.reduce((total, item) => {
            return total + item.quantity * item.price;
        }, 0);

        // ✔ Save Cart
        await userCart.save();

        // ✔ Return Updated Cart
        return res.status(200).json({
            success: true,
            message: "Cart updated successfully",
            cart: userCart,
        });


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to remove item from cart",
            error: error.message,
        });
    }
};

export const clearCart = async (req, res) => {
    try {
        //         Get User ID
        const user = req.user.id;
        if (!user) {
            return res.status(401).json({
                message: "user ont loged in",
                error: true
            })
        }

       



        // ✔ Find User Cart
        const userCart = await Cart.findOne({ user: user });
        if (!userCart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found for the user",
            });
        }

       

        // ✔ Clear Cart
        userCart.items = [];
        userCart.totalPrice = 0;
        await userCart.save();

        // ✔ Return Updated Cart
        return res.status(200).json({
            success: true,
            message: "Cart cleared successfully",
            cart: userCart,
        });



    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to clear cart",
            error: error.message,
        });
    }
};