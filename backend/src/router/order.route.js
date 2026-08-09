import express from "express";
import { isloged } from "../middleware/auth.middleware.js";
import { restaurantRole } from "../middleware/role.middleware.js";
import { placeOrder, getMyOrders, getRestaurantOrders, getOrderById, deleteOrder, cancelOrder, updateOrderStatus } from "../controller/order.controller.js";

export const orderRouter = express.Router();

orderRouter.post("/place-order", isloged, placeOrder);
orderRouter.get("/my-orders", isloged, getMyOrders);
orderRouter.get("/restaurant-orders", isloged, restaurantRole, getRestaurantOrders);
orderRouter.get("/:orderId", isloged, restaurantRole, getOrderById);
orderRouter.patch(
    "/:orderId/status",
    isloged,
    restaurantRole,
    updateOrderStatus
);

orderRouter.patch(
    "/:orderId/cancel",
    isloged,
    cancelOrder
);

orderRouter.delete(
    "/:orderId",
    isloged,
    restaurantRole,
    deleteOrder
);





