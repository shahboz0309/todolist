import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/tasklist"

export async function connect(){
    try {
        await mongoose.connect(MONGODB_URI)
        console.log("CONNECTED Successfully")
    } catch (error) {
        console.error("Error connected")
        throw error;
    }
}