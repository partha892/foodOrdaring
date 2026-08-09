import Food from "../models/food.model.js";
import Restaurant from "../models/restaurant.model.js";

export const createFood = async (req, res) => {
    try {
        const {
            name,
            description,
            category,
            price,
            image,
            available,
        } = req.body;
        const { restaurantid } = req.params;

        // Validation
        if (!restaurantid) {
            return res.status(400).json({
                success: false,
                message: "Restaurant ID is required",
            });
        }

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Food name is required",
            });
        }

        if (!category) {
            return res.status(400).json({
                success: false,
                message: "Category is required",
            });
        }

        if (price === undefined || price === null) {
            return res.status(400).json({
                success: false,
                message: "Price is required",
            });
        }

        // Check restaurant exists
        const restaurantExists = await Restaurant.findById(restaurantid);

        if (!restaurantExists) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }
        const existingFood = await Food.findOne({
            name,
            restaurant: restaurantid,
        });

        if (existingFood) {
            return res.status(400).json({
                success: false,
                message: "Food with this name already exists for the specified restaurant",
            });
        }

        // Create food
        const food = await Food.create({
            restaurant: restaurantid,
            name,
            description,
            category,
            price,
            image,
            available,
        });

        return res.status(201).json({
            success: true,
            message: "Food created successfully",
            data: food,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create food",
            error: error.message,
        });
    }
};



export const getAllFoods = async (req, res) => {
    try {

        const allFood = await Food.find({})
        if (!allFood || allFood.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No foods found",
            });
        }
        return res.status(200).json({
            success: true,
            message: "All foods fetched successfully",
            data: allFood,
        });



    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch foods",
            error: error.message,
        });
    }
};


export const getFoodById = async (req, res) => {
    try {

        const { foodid } = req.params;
        if (!foodid) {
            return res.status(400).json({
                success: false,
                message: "Food ID is required",
            });
        }

        const food = await Food.findById(foodid);
        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Food fetched successfully",
            data: food,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch food",
            error: error.message,
        });
    }
};


export const updateFood = async (req, res) => {
    try {
        const { restaurantid } = req.params;
        const { foodid } = req.params;
        const { name,
            description,
            category,
            price,
            image,
            available, } = req.body;


        if (!restaurantid) {
            return res.status(400).json({
                success: false,
                message: "Restaurant ID is required",
            });
        }
        const restaurantExists = await Restaurant.findById(restaurantid);

        if (!restaurantExists) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        if (!foodid) {
            return res.status(400).json({
                success: false,
                message: "Food ID is required",
            });
        }

        const food = await Food.findById(foodid);
        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found",
            });
        }
        if (food.restaurant.toString() !== restaurantid) {
            return res.status(400).json({
                success: false,
                message: "This food does not belong to the specified restaurant",
            });
        }

        food.name = name || food.name;
        food.description = description || food.description;
        food.category = category || food.category;
        food.price = price || food.price;
        food.image = image || food.image;
        food.available = available !== undefined ? available : food.available;

        await food.save()
        return res.status(200).json({
            success: true,
            message: "Food updated successfully",
            data: food,
        });


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update food",
            error: error.message,
        });
    }
};

// deleteFood()
export const deleteFood = async (req, res) => {
    try {
        const { restaurantid } = req.params;
        const { foodid } = req.params;

        if (!restaurantid) {
            return res.status(400).json({
                success: false,
                message: "Restaurant ID is required",
            });
        }

        if (!foodid) {
            return res.status(400).json({
                success: false,
                message: "Food ID is required",
            });
        }

        const food = await Food.findById(foodid);
        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found",
            });
        }

        if (food.restaurant.toString() !== restaurantid) {
            return res.status(400).json({
                success: false,
                message: "This food does not belong to the specified restaurant",
            });
        }

        await Food.findByIdAndDelete(foodid);

        return res.status(200).json({
            success: true,
            message: "Food deleted successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to delete food",
            error: error.message,
        });
    }
};