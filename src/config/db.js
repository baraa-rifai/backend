import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("mongo is connected");
    } catch (error) {
        console.log(error);
        console.log("mongo is not connected");
    }
}