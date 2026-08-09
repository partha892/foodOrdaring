export const adminRole = async (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized. Please login first."
            });
        }

        if (req.user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only."
            });
        }

        next();


    } catch (error) {
        console.error("Role Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};

export const restaurantRole = async (req, res ,next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized. Please login first."
            });
        }

        if (req.user.role !== "restaurant") {
            return res.status(403).json({
                success: false,
                message: "Access denied. restaurant only."
            });
        }

        next();

    } catch (error) {
        console.error("Role Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};

