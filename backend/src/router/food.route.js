import express from "express";
import { restaurantRole } from "../middleware/role.middleware.js";
import { isloged } from "../middleware/auth.middleware.js";
import { createFood, getAllFoods, getFoodById, updateFood ,deleteFood} from "../controller/food.controller.js";

export const foodRouter = express.Router();

foodRouter.post("/:restaurantid/createfood", isloged ,restaurantRole, createFood);
foodRouter.get("/:restaurantid/foods", getAllFoods);
foodRouter.get("/:foodid", getFoodById);
foodRouter.put("/:restaurantid/updatefood/:foodid",isloged, restaurantRole, updateFood);
foodRouter.delete("/:restaurantid/deletefood/:foodid",isloged, restaurantRole, deleteFood);
    

