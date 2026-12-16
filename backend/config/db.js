import "dotenv/config";
import mongoose from "mongoose";

async function connectDB(params) {
    try {
        const connection = await mongoose.connect(process.env.MONGODB_URI)
        console.log("mongoDB is connected successfully");

    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

export { connectDB };