import mongoose from "mongoose"

export const connectDB = async() => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log("connected db")
    } catch (error) {
        console.log("mongoDB error",error)
    }
}