import mongoose from "mongoose"


export const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.DBNAME)
        console.log("Database connected successfully 🚀.");
    } catch (error) {
        console.error("❌ Database connection failed:", error.message);

    }
}