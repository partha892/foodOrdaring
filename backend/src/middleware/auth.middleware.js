import jwt from "jsonwebtoken"
export const isloged = async (req, res ,next) => {
    try {

        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();


    } catch (error) {
        console.error("isloged Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.messagea
        });
    }
};