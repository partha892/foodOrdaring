import express from "express"
import { isloged } from "../middleware/auth.middleware.js"
import { restaurantRole } from "../middleware/role.middleware.js"
import { createRestaurant, deleteRestaurant, getAllRestaurants, getRestaurantById, updateRestaurant } from "../controller/restaurant.controller.js"


export const resturentRouter = express.Router()

resturentRouter.post("/create", isloged, restaurantRole, createRestaurant)
resturentRouter.get("/allresturent", isloged, getAllRestaurants)
resturentRouter.get("/resturent/:restaurantId", isloged, getRestaurantById)
resturentRouter.post("/resturent/:restaurantId", isloged, restaurantRole ,updateRestaurant)
resturentRouter.delete("/resturent/:restaurantId", isloged, restaurantRole ,deleteRestaurant)