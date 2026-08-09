import Cart from "../models/cart.model.js";
import Order from "../models/order.model.js";
import Restaurant from "../models/restaurant.model.js";


export const placeOrder = async (req, res) => {
    try {
        const user = req.user.id

        if (!user) {
            return res.status(401).json({
                message: "user not logged in",
                error: true
            })
        }

        const userCart = await Cart.findOne({ user: user }).populate("items.foodId");
        if (!userCart || userCart.items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty",
                error: true
            })
        }

        // ✔ Get Restaurant ID
        const restaurantId = userCart.items[0].foodId.restaurant;

        // ✔ Check all foods belong to same restaurant (Optional)
        const sameRestaurant = userCart.items.every(
            (item) =>
                item.foodId.restaurant.toString() ===
                restaurantId.toString()
        );

        if (!sameRestaurant) {
            return res.status(400).json({
                success: false,
                message: "You can only order from one restaurant at a time",
            });
        }

        // ✔ Prepare Order Items
        const orderItems = userCart.items.map((item) => ({
            food: item.foodId._id,
            quantity: item.quantity,
        }));

        // ✔ Total Amount
        const totalAmount = userCart.totalPrice;
        // ✔ Create Order
        const order = await Order.create({
            customer: user,
            restaurant: restaurantId._id,
            items: orderItems,
            totalAmount,
        });

        // ✔ Clear Cart
        userCart.items = [];
        userCart.totalPrice = 0;

        await userCart.save();

        // ✔ Return Response
        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order,
        });



    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to place order",
            error: error.message,
        });
    }
};

export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ customer: req.user.id }).populate("restaurant").populate("items.food");

        return res.status(200).json({
            success: true,
            orders,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch orders",
            error: error.message,
        });
    }
};


export const getRestaurantOrders = async (req, res) => {
    try {
        const ownerId = req.user.id;

        // Find restaurant owned by logged-in user
        const restaurant = await Restaurant.findOne({ owner: ownerId });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        // Find orders for this restaurant
        const orders = await Order.find({
            restaurant: restaurant._id,
        })
            .populate("customer", "name email phone")
            .populate("items.food", "name price");

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch restaurant orders",
            error: error.message,
        });
    }
};

export const getOrderById = async (req, res) => {
    try {
         const ownerId = req.user.id;
        const { orderId } = req.params;

        // Find restaurant owned by logged-in user
        const restaurant = await Restaurant.findOne({ owner: ownerId });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        // Find the order
        const order = await Order.findOne({
            _id: orderId,
            restaurant: restaurant._id,
        })
            .populate("customer", "name email phone")
            .populate("items.food");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        return res.status(200).json({
            success: true,
            order,
        });


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch order",
            error: error.message,
        });
    }
};


// Restaurant Owner
export const updateOrderStatus = async (req, res) => {
    try {
        const ownerId = req.user.id;
        const { orderId } = req.params;
        const { orderStatus } = req.body;

        if (!orderStatus) {
            return res.status(400).json({
                success: false,
                message: "Order status is required",
            });
        }

        const validStatus = [
            "Pending",
            "Preparing",
            "Out for Delivery",
            "Delivered",
            "Cancelled",
        ];

        if (!validStatus.includes(orderStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status",
            });
        }

        const restaurant = await Restaurant.findOne({ owner: ownerId });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        const order = await Order.findOne({
            _id: orderId,
            restaurant: restaurant._id,
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        order.orderStatus = orderStatus;

        await order.save();

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update order status",
            error: error.message,
        });
    }
};

// Customer
export const cancelOrder = async (req, res) => {
    try {

        const { orderId } = req.params;

        const order = await Order.findOne({
            _id: orderId,
            customer: req.user.id,
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        if (order.orderStatus !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "Order cannot be cancelled now",
            });
        }

        order.orderStatus = "Cancelled";

        await order.save();

        return res.status(200).json({
            success: true,
            message: "Order cancelled successfully",
            order,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to cancel order",
            error: error.message,
        });
    }
};

// Restaurant Owner
export const deleteOrder = async (req, res) => {
    try {

        const ownerId = req.user.id;
        const { orderId } = req.params;

        const restaurant = await Restaurant.findOne({ owner: ownerId });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        const order = await Order.findOne({
            _id: orderId,
            restaurant: restaurant._id,
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        await Order.findByIdAndDelete(orderId);

        return res.status(200).json({
            success: true,
            message: "Order deleted successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to delete order",
            error: error.message,
        });
    }
};