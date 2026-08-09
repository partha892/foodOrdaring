import Restaurant from "../models/restaurant.model.js";


export const createRestaurant = async (req, res) => {
    try {
        const {
            name,
            description,
            logo,
            address,
            phone,
            openingHours
        } = req.body;
        //name
        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Restaurant name is required"
            });
        }

        // Description
        if (!description) {
            return res.status(400).json({
                success: false,
                message: "Description is required"
            });
        }



        // Address
        if (!address) {
            return res.status(400).json({
                success: false,
                message: "Address is required"
            });
        }

        // Phone
        if (!phone) {
            return res.status(400).json({
                success: false,
                message: "Phone number is required"
            });
        }

        // Opening Hours
        if (!openingHours) {
            return res.status(400).json({
                success: false,
                message: "Opening hours are required"
            });
        }

        const exsistresturenr = await Restaurant.findOne({ name })
        if (exsistresturenr) {
            return res.status(400).json({
                success: false,
                message: "resturend alredy exsist"
            });
        }

        const restaurant = await Restaurant.create({
            owner: req.user.id,
            name,
            description,
            logo,
            address,
            phone,
            openingHours
        });

        return res.status(201).json({
            success: true,
            message: "Restaurant created successfully",
            restaurant
        });



    } catch (error) {
        console.error("Create Restaurant Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};

export const getAllRestaurants = async (req, res) => {
    try {
        const allResturent = await Restaurant.find()
        return res.status(200).json({
            success: true,
            message: "All Restaurant",
            allResturent
        });


    } catch (error) {
        console.error("getAllRestaurants Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};

export const getRestaurantById = async (req, res) => {
    try {
        const { restaurantId } = req.params;


        if (!restaurantId) {
            return res.status(400).json({
                success: false,
                message: "restaurant Id is required"
            });
        }

        const findResturent = await Restaurant.findById(restaurantId)
        if (!findResturent) {
            return res.status(404).json({
                success: false,
                message: "restaurantId is not found"
            });

        }

        return res.status(200).json({
            message: "find resturent",
            findResturent,
            error: false
        })


    } catch (error) {
        console.error("getRestaurantById Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};

export const updateRestaurant = async (req, res) => {
    try {
        const { restaurantId } = req.params;
        const {
            name,
            description,
            logo,
            address,
            phone,
            openingHours
        } = req.body;

        if (!restaurantId) {
            return res.status(400).json({
                success: false,
                message: "restaurant Id is required"
            });
        }

        const restaurant = await Restaurant.findByIdAndUpdate(restaurantId)
        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "restaurantId is not found"
            });

        }

        restaurant.name = name || restaurant.name;
        restaurant.description = description || restaurant.description;
        restaurant.logo = logo || restaurant.logo;
        restaurant.address = address || restaurant.address;
        restaurant.phone = phone || restaurant.phone;
        restaurant.openingHours = openingHours || restaurant.openingHours;

        await restaurant.save();

        return res.status(200).json({
            success: true,
            message: "Restaurant updated successfully",
            restaurant
        });





    } catch (error) {
        console.error("updateRestaurant Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};

export const deleteRestaurant = async (req, res) => {
    try {
        const { restaurantId } = req.params;


        if (!restaurantId) {
            return res.status(400).json({
                success: false,
                message: "restaurant Id is required"
            });
        }

        const findResturent = await Restaurant.findByIdAndDelete(restaurantId)
        if (!findResturent) {
            return res.status(404).json({
                success: false,
                message: "restaurantId is not found"
            });

        }
        return res.status(200).json({
            success: true,
            message: "Restaurant deleted successfully"
        });



    } catch (error) {
        console.error("deleteRestaurant Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};